#!/bin/bash

echo "========================================"
echo " eMall Database Reset Script"
echo "========================================"
echo ""

# Check if database exists
if [ -f "data/emall-dev.sqlite" ]; then
    echo "Creating backup of existing database..."
    TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
    cp data/emall-dev.sqlite "data/emall-dev.sqlite.backup.$TIMESTAMP"
    echo "Backup created: data/emall-dev.sqlite.backup.$TIMESTAMP"
    echo ""

    echo "Deleting current database..."
    rm data/emall-dev.sqlite
    echo "Database deleted."
    echo ""
else
    echo "No existing database found."
    echo ""
fi

echo "Database will be recreated when you start the backend."
echo ""
echo "To start the backend with fresh database:"
echo "  ./mvnw spring-boot:run"
echo ""
