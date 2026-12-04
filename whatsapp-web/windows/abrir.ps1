# Sofia: una sola conexion de WhatsApp Web. Las respuestas y los modos se manejan en Sofia Web.
# Al cerrar esta ventana, se detienen el conector y el tunel seguro.
param([switch]$Probar, [switch]$Ventana)

$ErrorActionPreference = "Stop"
$base = $PSScriptRoot
$app = Join-Path $base "app"
$datos = Join-Path $base "datos"
$claveArchivo = Join-Path $base "clave.txt"
$log = Join-Path $base "servidor.log"
$tunelLog = Join-Path $base "tunel.log"
$puerto = 18750
$url = "http://127.0.0.1:$puerto"
$webApp = "https://creoqisaac-cloud.github.io/Sofia/"
$servidor = Join-Path $app "prueba\servidor\servidor.mjs"

if (-not $Probar -and -not $Ventana) {
  Start-Process -WindowStyle Hidden -FilePath (Join-Path $PSHOME "powershell.exe") -ArgumentList "-NoProfile -STA -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Ventana"
  return
}

New-Item -ItemType Directory -Force -Path $datos | Out-Null
if (-not (Test-Path -LiteralPath $claveArchivo)) {
  $bytes = New-Object byte[] 24
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  Set-Content -Encoding ascii -NoNewline -LiteralPath $claveArchivo -Value ([Convert]::ToBase64String($bytes) -replace '[+/=]', '')
}
$clave = (Get-Content -Raw -LiteralPath $claveArchivo).Trim()
$auth = "Basic " + [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("sofia:$clave"))
$cloudflared = @((Get-Command cloudflared.exe -ErrorAction SilentlyContinue).Source, "${env:ProgramFiles(x86)}\cloudflared\cloudflared.exe", "$env:ProgramFiles\cloudflared\cloudflared.exe") | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
$script:server = $null
$script:tunel = $null
$script:ultimoQr = ""
$script:reintentos = 0
$script:vinculado = $false
$script:headers = @{ Authorization = $auth }

function Pedir([string]$ruta) {
  $r = [Net.HttpWebRequest]::Create("$url$ruta")
  $r.Timeout = 1500
  $r.Headers.Add("Authorization", $auth)
  $resp = $r.GetResponse()
  try { (New-Object IO.StreamReader($resp.GetResponseStream(), [Text.Encoding]::UTF8)).ReadToEnd() } finally { $resp.Close() }
}
function Ya-Prendida { try { Pedir "/api/salud" | Out-Null; return $true } catch { return $false } }
function Preparar-Entorno {
  $env:SOFIA_TOKEN = $clave
  $env:SOFIA_WHATSAPP_WEB = "1"
  $env:SOFIA_DATA_DIR = Join-Path $datos "datos"
  $env:SOFIA_BIND = "127.0.0.1"
  $env:PORT = "$puerto"
  $env:SOFIA_APP_URL = $webApp
  foreach ($v in "SOFIA_SOLO_MI_WHATSAPP", "SOFIA_PRUEBA_NUMERO", "SOFIA_CHAT_PROPIO", "CF_ACCOUNT_ID", "CF_API_TOKEN", "SOFIA_ESPERA") { Remove-Item "Env:$v" -ErrorAction SilentlyContinue }
  $env:SOFIA_PRUEBA_NUMERO = ""
  $env:SOFIA_CHAT_PROPIO = "0"
  if (-not $Probar) { $env:SOFIA_TUNEL_LOG = $tunelLog }
}
function Prender-Tunel {
  if (-not $cloudflared) { throw "Falta Cloudflare Tunnel. Instala cloudflared y vuelve a abrir Sofia." }
  if ($script:tunel -and -not $script:tunel.HasExited) { & (Join-Path $env:SystemRoot "System32\taskkill.exe") /PID $script:tunel.Id /T /F 2>&1 | Out-Null }
  Set-Content -LiteralPath $tunelLog -Value "" -Encoding ascii
  $salida = Join-Path $base "tunel-salida.log"
  $script:tunel = Start-Process -FilePath $cloudflared -ArgumentList @("tunnel", "--no-autoupdate", "--url", $url) -WindowStyle Hidden -RedirectStandardError $tunelLog -RedirectStandardOutput $salida -PassThru
}
function Direccion-Publica {
  if (-not (Test-Path -LiteralPath $tunelLog)) { return "" }
  $texto = Get-Content -Raw -LiteralPath $tunelLog -ErrorAction SilentlyContinue
  $matches = [regex]::Matches($texto, 'https://[a-z0-9-]+\.trycloudflare\.com')
  if ($matches.Count) { return $matches[$matches.Count - 1].Value }
  return ""
}
function Abrir-SofiaWeb {
  $publica = ""
  for ($n = 0; $n -lt 30 -and -not $publica; $n++) { $publica = Direccion-Publica; if (-not $publica) { Start-Sleep -Milliseconds 500 } }
  if (-not $publica) { throw "El acceso seguro sigue iniciando. Espera unos segundos y vuelve a tocar Abrir Sofia Web." }
  $u = [Uri]::EscapeDataString($publica)
  $k = [Uri]::EscapeDataString($clave)
  Start-Process "${webApp}#/conectar?u=$u&k=$k&next=auto"
}
function Prender-Servidor {
  $psi = New-Object Diagnostics.ProcessStartInfo
  $psi.FileName = Join-Path $env:SystemRoot "System32\cmd.exe"
  $psi.Arguments = "/c node `"$servidor`" > `"$log`" 2>&1"
  $psi.WorkingDirectory = $base
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true
  return [Diagnostics.Process]::Start($psi)
}
function Apagar-Servidor($p) {
  if ($p -and -not $p.HasExited) { & (Join-Path $env:SystemRoot "System32\taskkill.exe") /PID $p.Id /T /F 2>&1 | Out-Null }
}
function Ultimo-Error {
  $lineas = Get-Content -Encoding UTF8 -Tail 40 -LiteralPath $log -ErrorAction SilentlyContinue | Where-Object { $_ -match 'Error|error|no inici' }
  if ($lineas) { return [string]($lineas | Select-Object -Last 1) }
  return ""
}

if ($Probar) {
  Preparar-Entorno
  $env:SOFIA_ESPERA = "0"
  $proc = Prender-Servidor
  $listo = $false
  for ($n = 0; $n -lt 90 -and -not $proc.HasExited; $n++) { if (Ya-Prendida) { $listo = $true; break }; Start-Sleep -Seconds 1 }
  $pagina = ""
  for ($n = 0; $n -lt 120 -and $listo; $n++) { try { $pagina = Pedir "/vincular" } catch { }; if ($pagina -match 'data:image/png') { break }; Start-Sleep -Seconds 1 }
  Apagar-Servidor $proc
  Get-Content -Encoding UTF8 -LiteralPath $log -ErrorAction SilentlyContinue | Out-Host
  if (-not $listo) { throw "PRUEBA: el servidor no arranco." }
  if ($pagina -notmatch 'Vincular Sof') { throw "PRUEBA: la pagina del QR no respondio: $pagina" }
  if ($pagina -notmatch 'data:image/png') { throw "PRUEBA: WhatsApp Web no dio el QR. $(Ultimo-Error)" }
  Write-Host "PRUEBA OK: servidor listo y QR de WhatsApp en la ventana."
  return
}

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[Windows.Forms.Application]::EnableVisualStyles()
$form = New-Object Windows.Forms.Form
$form.Text = "Sofia | WhatsApp"
$form.StartPosition = "CenterScreen"
$form.ClientSize = New-Object Drawing.Size(440, 570)
$form.FormBorderStyle = "FixedDialog"
$form.MaximizeBox = $false
$form.Font = New-Object Drawing.Font("Segoe UI", 10)
try { $ico = Join-Path $base "sofia.ico"; if (Test-Path -LiteralPath $ico) { $form.Icon = New-Object Drawing.Icon $ico } } catch { }
$titulo = New-Object Windows.Forms.Label
$titulo.Text = "Una sola conexion de WhatsApp"
$titulo.Font = New-Object Drawing.Font("Segoe UI", 13, [Drawing.FontStyle]::Bold)
$titulo.SetBounds(18, 16, 400, 30); $form.Controls.Add($titulo)
$bIniciar = New-Object Windows.Forms.Button; $bIniciar.Text = "Iniciar conexion"; $bIniciar.SetBounds(18, 58, 145, 34); $form.Controls.Add($bIniciar)
$bPanel = New-Object Windows.Forms.Button; $bPanel.Text = "Abrir Sofia Web"; $bPanel.SetBounds(176, 58, 240, 34); $form.Controls.Add($bPanel)
$estado = New-Object Windows.Forms.Label; $estado.SetBounds(18, 104, 400, 58); $estado.Text = "Iniciando conexion segura..."; $form.Controls.Add($estado)
$qr = New-Object Windows.Forms.PictureBox; $qr.SetBounds(70, 170, 300, 300); $qr.SizeMode = "Zoom"; $form.Controls.Add($qr)
$nota = New-Object Windows.Forms.Label
$nota.Text = "Escanea el QR desde WhatsApp Business > Dispositivos vinculados. Configura respuestas, pruebas y modo seguro en Sofia Web > WhatsApp > Automatico."
$nota.SetBounds(18, 482, 400, 65); $form.Controls.Add($nota)
$timer = New-Object Windows.Forms.Timer; $timer.Interval = 1200

function Iniciar {
  if (Ya-Prendida) { [Windows.Forms.MessageBox]::Show("La conexion ya esta activa.", "Sofia") | Out-Null; return }
  Preparar-Entorno
  Prender-Tunel
  $script:server = Prender-Servidor
  $script:vinculado = $false
  $script:reintentos = 0
  $bIniciar.Text = "Detener conexion"
  $estado.Text = "Iniciando WhatsApp Web y el acceso seguro a Sofia Web..."
  $timer.Start()
}
function Detener {
  $timer.Stop()
  Apagar-Servidor $script:server
  $script:server = $null
  if ($script:tunel -and -not $script:tunel.HasExited) { & (Join-Path $env:SystemRoot "System32\taskkill.exe") /PID $script:tunel.Id /T /F 2>&1 | Out-Null }
  $script:tunel = $null
  $qr.Image = $null; $script:ultimoQr = ""
  $bIniciar.Text = "Iniciar conexion"
  $estado.Text = "Conexion detenida. Toca Iniciar conexion para volver a abrirla."
}
$bIniciar.Add_Click({ if ($script:server) { Detener } else { try { Iniciar } catch { $estado.Text = $_.Exception.Message; $bIniciar.Text = "Iniciar conexion" } } })
$bPanel.Add_Click({ try { Abrir-SofiaWeb } catch { [Windows.Forms.MessageBox]::Show($_.Exception.Message, "Sofia Web") | Out-Null } })
$timer.Add_Tick({
  if (-not $script:server) { return }
  if ($script:server.HasExited) {
    $script:reintentos++
    if ($script:reintentos -le 3) { $estado.Text = "Reiniciando el conector para recuperar la conexion..."; $script:server = Prender-Servidor; return }
    $estado.Text = "No pude iniciar el conector. Revisa $log. $(Ultimo-Error)"; Detener; return
  }
  if ($script:tunel -and $script:tunel.HasExited) { try { Prender-Tunel } catch { $estado.Text = $_.Exception.Message } }
  try { $pagina = Pedir "/vincular" } catch { return }
  $m = [regex]::Match($pagina, 'data:image/png;base64,([A-Za-z0-9+/=]+)')
  if ($m.Success) {
    if ($m.Groups[1].Value -ne $script:ultimoQr) {
      $script:ultimoQr = $m.Groups[1].Value
      $stream = New-Object IO.MemoryStream(, [Convert]::FromBase64String($script:ultimoQr))
      $old = $qr.Image; $qr.Image = [Drawing.Bitmap]::FromStream($stream); $stream.Dispose(); if ($old) { $old.Dispose() }
    }
    $estado.Text = "Abre WhatsApp Business > Dispositivos vinculados > Vincular un dispositivo y escanea el QR."
    $script:vinculado = $false
  } elseif ($pagina -match 'WhatsApp vinculado') {
    if (-not $script:vinculado) { $qr.Image = $null; $script:ultimoQr = ""; $script:reintentos = 0 }
    $script:vinculado = $true
    $estado.Text = "WhatsApp vinculado. Abre Sofia Web para configurar el modo de respuesta y consultar conversaciones."
  } else { $estado.Text = "Conectando WhatsApp Web..." }
})
$form.Add_FormClosing({ $timer.Stop(); Apagar-Servidor $script:server; if ($script:tunel -and -not $script:tunel.HasExited) { & (Join-Path $env:SystemRoot "System32\taskkill.exe") /PID $script:tunel.Id /T /F 2>&1 | Out-Null } })
$form.Add_Shown({ try { Iniciar } catch { $estado.Text = $_.Exception.Message; $bIniciar.Text = "Iniciar conexion" } })
[Windows.Forms.Application]::Run($form)
