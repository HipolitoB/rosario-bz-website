from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent.parent


class TestRosarioBZSite(unittest.TestCase):
    def test_spanish_storefront_filters_and_quote_engine(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        js = (ROOT / "catalog.js").read_text(encoding="utf-8")
        self.assertIn('lang="es"', html)
        self.assertIn('data-filter="bordado"', html)
        self.assertIn('data-filter="estampa"', html)
        self.assertIn('id="quote-summary"', html)
        self.assertIn("Chomba", js)


if __name__ == "__main__":
    unittest.main()
