import { Link } from "react-router";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              À propos
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Votre boutique en ligne de confiance pour tous vos besoins en
              construction, électronique, cuisine et bien plus encore.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Liens rapides
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products"
                  className="hover:text-red-600 transition-colors"
                >
                  Tous les produits
                </Link>
              </li>
              <li>
                <Link
                  to="/products/construction"
                  className="hover:text-red-600 transition-colors"
                >
                  Construction
                </Link>
              </li>
              <li>
                <Link
                  to="/products/electronique"
                  className="hover:text-red-600 transition-colors"
                >
                  Électronique
                </Link>
              </li>
              <li>
                <Link
                  to="/products/cuisine"
                  className="hover:text-red-600 transition-colors"
                >
                  Cuisine
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Service client
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Conditions de vente
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Politique de retour
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Livraison
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span>Abidjan, Plateau, Côte d'Ivoire</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>+225 07 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>contact@eshop.ci</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm">
            <p>
              © {new Date().getFullYear()} E-Shop. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
