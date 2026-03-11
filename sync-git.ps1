# Configuration
$RepoUrl = "https://github.com/mafarma/Portefolio.git"

function Show-Menu {
    Write-Host "`n==========================================" -ForegroundColor Cyan
    Write-Host "   GIT SYNC MANAGER - AR.GANSORE" -ForegroundColor Yellow
    Write-Host "==========================================" -ForegroundColor Cyan
    Write-Host "1) 🚀 Première liaison au dépôt GitHub"
    Write-Host "2) 🔄 Mettre à jour (Add + Commit + Push)"
    Write-Host "3) 📊 Vérifier le statut"
    Write-Host "4) 🚪 Quitter"
    Write-Host "------------------------------------------" -ForegroundColor Cyan
}

while ($true) {
    Show-Menu
    $choice = Read-Host "Choisissez une option [1-4]"

    switch ($choice) {
        "1" {
            Write-Host "Initialisation du dépôt Git..." -ForegroundColor Yellow
            git init
            git add .
            git commit -m "Initial commit: Portfolio Sahel Digital Premium"
            git branch -M main
            git remote add origin $RepoUrl
            Write-Host "Envoi vers GitHub..." -ForegroundColor Yellow
            git push -u origin main
            Write-Host "✅ Liaison terminée avec succès !" -ForegroundColor Green
        }
        "2" {
            Write-Host "Préparation de la mise à jour..." -ForegroundColor Yellow
            git add .
            $message = Read-Host "Entrez votre message de commit (ou laissez vide pour 'Update')"
            if ([string]::IsNullOrWhiteSpace($message)) {
                $message = "Update: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
            }
            git commit -m $message
            Write-Host "Envoi des modifications..." -ForegroundColor Yellow
            git push origin main
            Write-Host "✅ Dépôt mis à jour !" -ForegroundColor Green
        }
        "3" {
            git status
        }
        "4" {
            exit
        }
        Default {
            Write-Host "Option invalide !" -ForegroundColor Red
        }
    }
}
