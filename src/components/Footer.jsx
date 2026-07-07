import { Leaf, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-green-900 text-white">

      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-12">

        <div>

          <div className="flex items-center gap-3">

            <Leaf size={36} />

            <h2 className="text-3xl font-bold">
              Kisan Alert AI
            </h2>

          </div>

          <p className="mt-6 leading-8 text-green-100">
            AI-powered Smart Water, Crop & Advisory System for sustainable agriculture.
          </p>

        </div>

        <div>

          <h3 className="text-2xl font-bold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-3 text-green-100">

            <li>Home</li>
            <li>Features</li>
            <li>AI Engine</li>
            <li>Dashboard</li>
            <li>Contact</li>

          </ul>

        </div>

        <div>

          <h3 className="text-2xl font-bold mb-6">
            Contact
          </h3>

          <div className="space-y-4 text-green-100">

            <p className="flex gap-3 items-center">
              <Mail size={18} />
              support@kisanalert.ai
            </p>

            <p className="flex gap-3 items-center">
              <Phone size={18} />
              +91 XXXXX XXXXX
            </p>

            <p className="flex gap-3 items-center">
              <MapPin size={18} />
              India
            </p>

          </div>

        </div>

      </div>

      <div className="border-t border-green-800 text-center py-6 text-green-200">

        © 2026 Kisan Alert AI | Built for Smart India Hackathon

      </div>

    </footer>
  );
}

export default Footer;