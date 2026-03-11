#!/bin/bash

# Couleurs
CYAN='\033[0;36m'
ORANGE='\033[0;33m'
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

REPO_URL="https://github.com/mafarma/Portefolio.git"

show_menu() {
    echo -e "${CYAN}==========================================${NC}"
    echo -e "${ORANGE}   GIT SYNC MANAGER - AR.GANSORE${NC}"
    echo -e "${CYAN}==========================================${NC}"
    echo -e "1) 🚀 Première liaison au dépôt GitHub"
    echo -e "2) 🔄 Mettre à jour (Add + Commit + Push)"
    echo -e "3) 📊 Vérifier le statut"
    echo -e "4) 🚪 Quitter"
    echo -e "${CYAN}------------------------------------------${NC}"
}

first_link() {
    echo -e "${ORANGE}Initialisation du dépôt Git...${NC}"
    git init
    git add .
    git commit -m "Initial commit: Portfolio Sahel Digital Premium"
    git branch -M main
    git remote add origin $REPO_URL
    echo -e "${ORANGE}Envoi vers GitHub (Premier push)...${NC}"
    git push -u origin main
    echo -e "${GREEN}✅ Liaison terminée avec succès !${NC}"
}

update_repo() {
    echo -e "${ORANGE}Préparation de la mise à jour...${NC}"
    git add .
    read -p "Entrez votre message de commit (ou laissez vide pour 'Update'): " message
    if [ -z "$message" ]; then
        message="Update: $(date +'%Y-%m-%d %H:%M')"
    fi
    git commit -m "$message"
    echo -e "${ORANGE}Envoi des modifications...${NC}"
    git push origin main
    echo -e "${GREEN}✅ Dépôt mis à jour !${NC}"
}

while true; do
    show_menu
    read -p "Choisissez une option [1-4]: " choice
    case $choice in
        1) first_link ;;
        2) update_repo ;;
        3) git status ;;
        4) exit 0 ;;
        *) echo -e "${RED}Option invalide !${NC}" ;;
    esac
    echo ""
done
