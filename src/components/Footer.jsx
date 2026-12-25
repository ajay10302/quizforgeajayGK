const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-5 text-center border-t border-gray-200 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        © {currentYear}{" "}
        <span className="font-semibold text-gray-900 dark:text-white">
          Ajay Thakur
        </span>
        . All rights reserved.
      </p>

      <p className="mt-1 text-xs text-gray-400">
        Designed & Developed with ❤️ by Ajay Thakur
      </p>
    </footer>
  );
};

export default Footer;
