# IndexNow 批量推送脚本
$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$RootDir = Split-Path -Parent $ScriptDir

$KeyFile = Get-ChildItem -Path $RootDir -Filter "*.txt" | Where-Object { $_.BaseName -match '^[a-f0-9]{32}$' } | Select-Object -First 1

if (-not $KeyFile) {
    Write-Error "未找到 32 位 IndexNow key 文件 (*.txt)"
    exit 1
}

$Key = (Get-Content $KeyFile.FullName -Raw).Trim()
$HostName = "jichangtu.online"
$KeyLocation = "https://$HostName/$($KeyFile.Name)"

$SitemapPath = Join-Path $RootDir "sitemap.xml"
if (-not (Test-Path $SitemapPath)) {
    Write-Error "未找到 sitemap.xml 文件"
    exit 1
}

[xml]$xml = Get-Content $SitemapPath
$urls = @($xml.urlset.url.loc)

Write-Host "=========================================="
Write-Host "IndexNow 提交准备"
Write-Host "站点域名: $HostName"
Write-Host "密钥文件: $($KeyFile.Name)"
Write-Host "密钥地址: $KeyLocation"
Write-Host "推送 URL 数量: $($urls.Count)"
Write-Host "=========================================="

$payload = @{
    host = $HostName
    key = $Key
    keyLocation = $KeyLocation
    urlList = $urls
} | ConvertTo-Json -Depth 5

$endpoints = @(
    "https://api.indexnow.org/IndexNow",
    "https://www.bing.com/indexnow"
)

foreach ($endpoint in $endpoints) {
    Write-Host "正在推送到 $endpoint ..."
    try {
        $response = Invoke-WebRequest -Uri $endpoint -Method POST -Body ([System.Text.Encoding]::UTF8.GetBytes($payload)) -ContentType "application/json; charset=utf-8" -UseBasicParsing
        Write-Host "-> 响应状态码: $($response.StatusCode) ($($response.StatusDescription))" -ForegroundColor Green
    } catch {
        $ex = $_.Exception
        if ($ex.Response) {
            $code = [int]$ex.Response.StatusCode
            $desc = $ex.Response.StatusDescription
            Write-Host "-> 响应状态码: $code ($desc)" -ForegroundColor Yellow
            $reader = New-Object System.IO.StreamReader($ex.Response.GetResponseStream())
            $errBody = $reader.ReadToEnd()
            if ($errBody) {
                Write-Host "   详情: $errBody" -ForegroundColor DarkGray
            }
        } else {
            Write-Host "-> 请求异常: $($ex.Message)" -ForegroundColor Red
        }
    }
}
Write-Host "推送完成！"
