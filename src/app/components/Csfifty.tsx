export default function CSfifty() {
  return (
    <section className="px-6 py-10 bg-gray-50 rounded-2xl shadow-md">
      {/* Main Heading */}
      <h1 className="text-3xl font-extrabold text-gray-900">
        CS50: Cyber Security
      </h1>

      {/* Course Intro */}
      <p className="mt-4 text-gray-700 leading-relaxed">
        <span className="font-semibold">CS50 Cyber Security</span> is a free
        online course offered by{" "}
        <span className="font-medium">Harvard University</span> via{" "}
        <span className="font-medium">edX</span>. It provides a strong
        introduction to{" "}
        <span className="italic">
          cryptography, network security, web security, and more
        </span>
        .
      </p>

      {/* Transition */}
      <p className="mt-4 text-gray-600">
        Below is an overview of key lessons and tools I learned from the course:
      </p>

      {/* Table of contents */}
      <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
        <li>
          <a href="#1" className="text-blue-600 hover:underline">
            Lecture 1: Securing Accounts
          </a>
        </li>
        <li>
          <a href="#2" className="text-blue-600 hover:underline">
            Lecture 2: Securing Data
          </a>
        </li>
        <li>
          <a href="#3" className="text-blue-600 hover:underline">
            Lecture 3: Securing Systems
          </a>
        </li>
        <li>
          <a href="#4" className="text-blue-600 hover:underline">
            Lecture 4: Securing Software
          </a>
        </li>
        <li>
          <a href="#5" className="text-blue-600 hover:underline">
            Lecture 5: Preserving Privacy
          </a>
        </li>
      </ul>

      {/* === Lecture 1 Section === */}
      <section id="1" className="mt-10">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          🔐 Lecture 1: Securing Your Accounts
        </h2>
        <span className="text-sm text-gray-500">Notes taken: 06 Sept 2025</span>

        <div className="mt-6 space-y-8 text-gray-700 leading-relaxed">
          {/* Security Definition */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">What is Security?</h3>
            <p className="mt-2">
              <strong>Security</strong> in computing means protecting data,
              accounts, and systems from unauthorized access, alteration, or
              destruction. It often starts with securing{" "}
              <strong>accounts</strong> such as email, social media, and banking.
            </p>
          </div>

          {/* Authentication vs Authorization */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">
              Authentication vs Authorization
            </h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                <strong>Authentication</strong>: Proving identity
                <br />
                <em>Example:</em> logging in with username + password.
              </li>
              <li>
                <strong>Authorization</strong>: Defining permissions
                <br />
                <em>Example:</em> admins can delete users, normal users cannot.
              </li>
            </ul>
            <blockquote className="border-l-4 border-blue-500 pl-3 mt-3 text-sm text-gray-600">
              Passwords must be strong, unique, and private.
            </blockquote>
          </div>

          {/* Password Security */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Password Security</h3>

            <h4 className="font-medium mt-2">Weaknesses</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Dictionary-based passwords are guessable.</li>
              <li>4-digit PIN → only 10,000 possibilities.</li>
            </ul>

            <h4 className="font-medium mt-3">Attack Methods</h4>
            <ol className="list-decimal list-inside text-sm space-y-1">
              <li>Dictionary Attacks</li>
              <li>Brute-Force Attacks</li>
            </ol>

            <h4 className="font-medium mt-3">Python Example</h4>
            <pre className="mt-3 p-3 bg-black text-gray-300 text-xs rounded-lg overflow-x-auto">
{`import string

chars = string.digits + string.ascii_letters + string.punctuation
print(len(chars))  # ~70

count = 0
for i in chars:
    for j in chars:
        for k in chars:
            for l in chars:
                count += 1

print("Total:", count)`}
            </pre>
            <p className="mt-2 text-sm">
              Nearly <strong>7 million combos</strong> for 4-char passwords —
              crackable in seconds.
            </p>

            <h4 className="font-medium mt-3">Mitigations</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Use long, complex passwords</li>
              <li>Enable login attempt limits</li>
              <li>Avoid real words/personal info</li>
            </ul>
          </div>

          {/* MFA */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Multi-Factor Authentication</h3>
            <p>
              MFA combines multiple factors: knowledge (password), possession
              (device), inherence (biometrics).
            </p>
            <h4 className="mt-3 font-medium">Weaknesses</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>SIM swapping</li>
              <li>Keylogging</li>
              <li>Credential stuffing</li>
              <li>Phishing</li>
              <li>MITM attacks</li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Solutions & Best Practices</h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>
                <strong>Single Sign-On (SSO):</strong> one secure login across
                services.
              </li>
              <li>
                <strong>Password Managers:</strong> generate + store strong
                passwords.
              </li>
              <li>
                <strong>Passkeys:</strong> passwordless login with public-key
                crypto.
              </li>
            </ul>
          </div>

          {/* Key Takeaways */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Key Takeaways</h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Passwords alone are not enough → use MFA or passkeys.</li>
              <li>Unique, long credentials resist brute-force attacks.</li>
              <li>SSO & password managers = security + usability.</li>
              <li>Stay alert to phishing/social engineering.</li>
            </ul>
          </div>

          {/* Skills & Tools */}
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold">Key Skills & Tools</h3>

            <p className="mt-2">
              <strong>Skills Learned:</strong> Simulated dictionary, brute-force,
              phishing, and credential stuffing attacks.
            </p>

            {/* Tools by Levels */}
            <div className="mt-4 grid md:grid-cols-3 gap-4">
              <div className="bg-gray-100 p-3 rounded-lg">
                <h4 className="font-semibold text-blue-700">
                  Level 1 Tools
                  <span className="block text-xs text-gray-500">
                    (06–12 Sept 2025)
                  </span>
                </h4>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>Hydra</li>
                  <li>Medusa</li>
                  <li>John the Ripper / Hashcat</li>
                  <li>Ncrack</li>
                  <li>reCAPTCHA / hCaptcha</li>

                </ul>
              </div>

              <div className="bg-gray-100 p-3 rounded-lg">
                <h4 className="font-semibold text-green-700">
                  Level 2 Tools
                  <span className="block text-xs text-gray-500">
                    (12–18 Sept 2025)
                  </span>
                </h4>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>Wireshark</li>
                  <li>Burp Suite / OWASP ZAP</li>
                  <li>WebAuthn libraries</li>
                  <li>YubiKey / Titan</li>
                </ul>
              </div>

              <div className="bg-gray-100 p-3 rounded-lg">
                <h4 className="font-semibold text-purple-700">
                  Level 3 Tools
                  <span className="block text-xs text-gray-500">
                    (18–24 Sept 2025)
                  </span>
                </h4>
                <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                  <li>SIEM (Splunk, ELK, Wazuh)</li>
                  <li>GoPhish (phishing simulation)</li>
                  <li>Have I Been Pwned API</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
