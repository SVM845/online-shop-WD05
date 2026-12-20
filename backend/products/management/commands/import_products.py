import json
from pathlib import Path

from django.core.management.base import BaseCommand
from products.models import Product


class Command(BaseCommand):
    help = "Import products from a JSON file"

    def handle(self, *args, **kwargs):
        file_path = Path(__file__).resolve().parents[2] / "data" / "products.json"

        with open(file_path, "r", encoding="utf-8") as file:
            products = json.load(file)

        for item in products:
            Product.objects.update_or_create(
                name=item["name"],
                defaults=item
            )

        self.stdout.write(
            self.style.SUCCESS(f"Successfully imported {len(products)} products.")
        )