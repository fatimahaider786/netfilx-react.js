import React from "react";

function Footer() {
  const footerLinks = [
    ["FAQ", "Investor Relations", "Ways to Watch", "Corporate Information", "Legal Notices"],
    ["Help Centre", "Jobs", "Terms of Use", "Contact Us", "Only on Netflix"],
    ["Account", "Redeem Gift Cards", "Privacy", "Speed Test", "Ad Choices"],
    ["Media Centre", "Buy Gift Cards", "Cookie Preferences", "Legal Guarantee"]
  ];

  return (
    <footer className="bg-black text-[#b3b3b3] pt-6 pb-12 px-10 md:px-40 border-t border-[#222]">
      <div className="max-w-6xl mx-auto">
        
        {/* Contact */}
        <div className="mb-8">
          <a href="#" className="hover:underline">
            Questions? Contact us.
          </a>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {footerLinks.map((column, i) => (
            <ul key={i} className="flex flex-col gap-3">
              {column.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Language */}
        <div className="mt-10">
          <select className="bg-black border border-gray-600 text-white py-2 px-6 text-sm">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* Region */}
        <p className="mt-6 text-sm">Netflix Norway</p>
      </div>
    </footer>
  );
}

export default Footer;