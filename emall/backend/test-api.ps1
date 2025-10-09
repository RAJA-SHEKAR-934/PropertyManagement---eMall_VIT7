# Test the backend API and login
Write-Host "🧪 Testing eMall Backend API" -ForegroundColor Cyan

# Test 1: Health Check
Write-Host "`n1. Testing Health Check..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:8081/actuator/health" -Method GET
    Write-Host "✅ Health Check: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Health Check Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 2: Test Controller
Write-Host "`n2. Testing Test Controller..." -ForegroundColor Yellow
try {
    $testHealth = Invoke-RestMethod -Uri "http://localhost:8081/api/test/health" -Method GET
    Write-Host "✅ Test Controller: $($testHealth.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Test Controller Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: List Users
Write-Host "`n3. Testing User List..." -ForegroundColor Yellow
try {
    $users = Invoke-RestMethod -Uri "http://localhost:8081/api/test/users" -Method GET
    Write-Host "✅ Users Found: $($users.count)" -ForegroundColor Green
    if ($users.users) {
        foreach ($user in $users.users) {
            Write-Host "   - $($user.email) ($($user.firstName) $($user.lastName)) - Roles: $($user.roles -join ', ')" -ForegroundColor Cyan
        }
    }
} catch {
    Write-Host "❌ User List Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 4: Login Test
Write-Host "`n4. Testing Login..." -ForegroundColor Yellow
$loginData = @{
    email = "admin@emall.local"
    password = "Admin@123"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Uri "http://localhost:8081/api/auth/login" -Method POST -Body $loginData -ContentType "application/json"
    Write-Host "✅ Login Successful!" -ForegroundColor Green
    Write-Host "   Token: $($loginResponse.data.accessToken.Substring(0,50))..." -ForegroundColor Green
    Write-Host "   User: $($loginResponse.data.user.firstName) $($loginResponse.data.user.lastName)" -ForegroundColor Green
    Write-Host "   Email: $($loginResponse.data.user.email)" -ForegroundColor Green
} catch {
    Write-Host "❌ Login Failed!" -ForegroundColor Red
    Write-Host "   Status: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    
    # Try to get response body
    if ($_.Exception.Response) {
        try {
            $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            $responseBody = $reader.ReadToEnd()
            Write-Host "   Response: $responseBody" -ForegroundColor Yellow
        } catch {
            Write-Host "   Could not read response body" -ForegroundColor Yellow
        }
    }
}

Write-Host "`n🎯 Test Complete!" -ForegroundColor Cyan