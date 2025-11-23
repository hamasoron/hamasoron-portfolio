'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-8 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Cloud Engineer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

