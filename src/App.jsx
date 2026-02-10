import { addDays, differenceInDays, format, subDays } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaAngry,
  FaBaby,
  FaBan,
  FaBars,
  FaBookMedical,
  FaLeaf,
  FaSadTear,
  FaShieldAlt,
  FaSmile,
  FaTimes,
  FaTint,
  FaVenus,
} from "react-icons/fa";
import {
  Link,
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";

// --- 1. NEW PREMIUM NAVBAR (Mobile Optimized) ---
const Navbar = ({ theme }) => {
  const [isOpen, setIsOpen] = useState(false); // মোবাইল মেনু খোলা/বন্ধের জন্য স্টেট
  const location = useLocation(); // রাউট চেঞ্জ হলে মেনু বন্ধ করার জন্য

  // পেজ চেঞ্জ হলে মোবাইল মেনু অটোমেটিক বন্ধ হবে
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // মেনু লিংকগুলোর স্টাইল
  const mobileLinkStyle =
    "text-4xl font-bold text-white hover:text-pink-200 transition duration-300";

  return (
    <nav
      className={`p-4 shadow-md ${theme === "red" ? "bg-red-600" : "bg-pink-600"} text-white transition-colors duration-500 sticky top-0 z-50`}
    >
      <div className="container mx-auto flex justify-between items-center px-4 relative z-50">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold flex items-center gap-2 z-50"
        >
          <FaVenus /> SheHealth
        </Link>

        {/* --- Desktop Menu (বড় স্ক্রিনে দেখাবে) --- */}
        <div className="hidden md:flex gap-6 text-sm font-medium items-center">
          <Link to="/" className="hover:opacity-80 transition">
            Home
          </Link>
          <Link to="/tracker" className="hover:opacity-80 transition">
            Tracker
          </Link>
          <Link to="/ovulation" className="hover:opacity-80 transition">
            Ovulation
          </Link>
          <Link
            to="/tips"
            className="hover:opacity-80 transition bg-white/20 px-3 py-1 rounded-full border border-white/30"
          >
            Health Tips
          </Link>
        </div>

        {/* --- Mobile Menu Button (হ্যামবার্গার আইকন) --- */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl focus:outline-none z-50 relative"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* --- FULL SCREEN MOBILE OVERLAY MENU --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center ${theme === "red" ? "bg-red-700/95" : "bg-pink-700/95"} backdrop-blur-lg md:hidden`}
          >
            {/* Background Design Element (Optional Circle) */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="flex flex-col items-center gap-10 relative z-50">
              <Link to="/" className={mobileLinkStyle}>
                Home
              </Link>
              <Link to="/tracker" className={mobileLinkStyle}>
                Tracker
              </Link>
              <Link to="/ovulation" className={mobileLinkStyle}>
                Ovulation
              </Link>
              <Link
                to="/tips"
                className={`${mobileLinkStyle} bg-white/20 px-6 py-2 rounded-full`}
              >
                Health Tips
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- 2. HOME PAGE ---
const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 bg-gradient-to-b from-transparent to-pink-100/50"
  >
    <div className="bg-white/30 backdrop-blur-md p-10 rounded-3xl border border-white/40 shadow-xl max-w-3xl mt-10">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
        আপনার স্বাস্থ্য, আপনার হাতে
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        পিরিয়ড ট্র্যাকিং, ওভুলেশন ক্যালকুলেটর এবং প্রেগন্যান্সি প্ল্যানিং এখন এক
        অ্যাপেই।
      </p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link
          to="/tracker"
          className="px-8 py-4 bg-pink-600 text-white rounded-full font-bold shadow-lg hover:bg-pink-700 transition transform hover:scale-105"
        >
          পিরিয়ড ট্র্যাক করুন
        </Link>
        <Link
          to="/tips"
          className="px-8 py-4 bg-white text-pink-600 border border-pink-200 rounded-full font-bold shadow-lg hover:bg-gray-50 transition transform hover:scale-105"
        >
          হেলথ টিপস পড়ুন
        </Link>
      </div>
    </div>
  </motion.div>
);

// --- 3. HEALTH TIPS PAGE (With Popup) ---
const HealthTips = () => {
  const [selectedId, setSelectedId] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "পিরিয়ড ক্র্যাম্প কমানোর ৫টি ঘরোয়া উপায়",
      category: "Pain Relief",
      short:
        "আদা চা পান করা, পেটে গরম পানির সেঁক দেওয়া এবং প্রচুর পানি পান করা পিরিয়ডের ব্যথা কমাতে সাহায্য করে।",
      fullContent:
        "পিরিয়ডের ব্যথা বা ডিসমেনোরিয়া অনেক নারীর জন্যই কষ্টকর। ব্যথা কমাতে যা যা করতে পারেন: ১. পেটে গরম পানির বোতল বা হট ব্যাগ দিয়ে সেঁক দিন। এটি জরায়ুর পেশী শিথিল করতে সাহায্য করে। ২. আদা চা বা ক্যামোমাইল চা পান করুন। ৩. প্রচুর পানি পান করুন, ডিহাইড্রেশন ব্যথা বাড়ায়। ৪. হালকা যোগব্যায়াম করুন। ৫. তৈলাক্ত বা অতিরিক্ত ভাজাপোড়া খাবার এড়িয়ে চলুন।",
      icon: <FaTint className="text-red-400 text-4xl" />,
    },
    {
      id: 2,
      title: "অনিয়মিত পিরিয়ড কেন হয়?",
      category: "Health Awareness",
      short:
        "হরমোনের ভারসাম্যহীনতা, অতিরিক্ত ওজন বা থাইরয়েডের সমস্যার কারণে পিরিয়ড অনিয়মিত হতে পারে।",
      fullContent:
        "স্বাভাবিক সাইকেল ২১ থেকে ৩৫ দিনের মধ্যে হয়। যদি আপনার পিরিয়ড এর চেয়ে আগে বা পরে হয়, তবে সেটি অনিয়মিত। এর মূল কারণগুলো হলো: ১. পলিসিস্টিক ওভারিয়ান সিন্ড্রোম (PCOS)। ২. থাইরয়েডের সমস্যা। ৩. অতিরিক্ত ওজন বা খুব কম ওজন। ৪. মানসিক চাপ বা স্ট্রেস। ৫. জন্মনিয়ন্ত্রণ পিল। যদি টানা ৩ মাস পিরিয়ড না হয়, দ্রুত ডাক্তার দেখান।",
      icon: <FaBookMedical className="text-blue-400 text-4xl" />,
    },
    {
      id: 3,
      title: "গর্ভধারণের সঠিক সময় কোনটি?",
      category: "Fertility",
      short:
        "ওভুলেশনের ৫ দিন আগে থেকে ওভুলেশনের দিন পর্যন্ত সময়টি গর্ভধারণের জন্য সবচেয়ে উপযুক্ত।",
      fullContent:
        "বাচ্চা নেওয়ার জন্য 'Fertile Window' চিনে নেওয়া জরুরি। ১. সাধারণত পিরিয়ড শুরু হওয়ার ১৪ দিন আগে ওভুলেশন হয়। ২. ওভুলেশনের দিন এবং তার আগের ৫ দিন হলো বাচ্চা নেওয়ার সেরা সময়। ৩. এই সময়ে শরীরের তাপমাত্রা সামান্য বাড়তে পারে। ৪. ওভুলেশন কিট ব্যবহার করে সঠিক সময় জানা যায়।",
      icon: <FaBaby className="text-green-400 text-4xl" />,
    },
    {
      id: 4,
      title: "পিরিয়ডের সময় হাইজিন বা পরিচ্ছন্নতা",
      category: "Hygiene",
      short:
        "প্রতি ৪-৬ ঘণ্টা পর পর প্যাড পরিবর্তন করা উচিত। সুতির অন্তর্বাস ব্যবহার করুন এবং পরিষ্কার থাকুন।",
      fullContent:
        "পিরিয়ডের সময় ইনফেকশন এড়াতে পরিচ্ছন্নতা সবচেয়ে জরুরি। ১. একই প্যাড ৬ ঘণ্টার বেশি ব্যবহার করবেন না। ২. মাসিকের কাপড় বা প্যাড ফেলার পর ভালো করে হাত ধোবেন। ৩. সুতির ও ঢিলেঢালা অন্তর্বাস পরবেন। ৪. যোনিপথ পরিষ্কার রাখতে শুধু পানি ব্যবহার করুন, সাবান নয়। ৫. দিনে অন্তত একবার গোসল করুন।",
      icon: <FaLeaf className="text-teal-400 text-4xl" />,
    },
  ];

  return (
    <div className="container mx-auto p-6 max-w-5xl relative">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2 mt-8">
        Health & Wellness Tips
      </h2>
      <p className="text-center text-gray-500 mb-10">
        সুস্থ থাকার জন্য আমাদের বিশেষজ্ঞ পরামর্শগুলো পড়ুন
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <motion.div
            key={blog.id}
            layoutId={blog.id}
            onClick={() => setSelectedId(blog.id)}
            className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition duration-300 cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="bg-gray-50 p-3 rounded-full">{blog.icon}</div>
              <div>
                <span className="text-xs font-bold text-pink-500 uppercase tracking-wide">
                  {blog.category}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-1 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {blog.short}
                </p>
                <button className="mt-4 text-pink-600 font-semibold text-sm hover:underline">
                  আরও পড়ুন →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* POPUP MODAL */}
      <AnimatePresence>
        {selectedId && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            {blogs
              .filter((b) => b.id === selectedId)
              .map((item) => (
                <motion.div
                  layoutId={selectedId}
                  key={item.id}
                  className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-2xl relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-red-100 hover:text-red-500 transition"
                  >
                    <FaTimes />
                  </button>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-pink-50 p-3 rounded-full text-2xl">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-pink-500 uppercase">
                        {item.category}
                      </span>
                      <h2 className="text-2xl font-bold text-gray-800">
                        {item.title}
                      </h2>
                    </div>
                  </div>
                  <div className="prose text-gray-600 leading-relaxed">
                    <p>{item.fullContent}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => setSelectedId(null)}
                      className="w-full bg-pink-600 text-white py-2 rounded-lg font-bold hover:bg-pink-700 transition"
                    >
                      বন্ধ করুন
                    </button>
                  </div>

                  <div className="mt-4 h-16 bg-gray-100 border border-dashed border-gray-300 rounded flex items-center justify-center text-xs text-gray-400">
                    Popup Ad Banner
                  </div>
                </motion.div>
              ))}
          </div>
        )}
      </AnimatePresence>

      <div className="mt-12 h-40 bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400">
        <span className="font-bold">Google Ad Banner</span>
      </div>
    </div>
  );
};

// --- 4. PRIVACY POLICY PAGE ---
const PrivacyPolicy = () => (
  <div className="container mx-auto p-8 max-w-3xl bg-white mt-10 rounded-2xl shadow-sm mb-20">
    <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
      <FaShieldAlt className="text-pink-600" /> Privacy Policy
    </h1>
    <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
      <p>
        <strong>Last Updated: February 2026</strong>
      </p>
      <p>
        SheHealth ("we", "our") is committed to protecting your privacy. This
        Privacy Policy explains how your information is handled.
      </p>
      <h3 className="text-lg font-bold text-gray-800 mt-4">
        1. Information Collection
      </h3>
      <p>
        We do not store your personal health data on our servers. All period and
        cycle data is stored locally on your device using LocalStorage.
      </p>
      <h3 className="text-lg font-bold text-gray-800 mt-4">2. Cookies & Ads</h3>
      <p>
        We use third-party vendors, including Google, which use cookies to serve
        ads based on a user's prior visits to our website.
      </p>
    </div>
  </div>
);

// --- 5. TRACKER PAGE ---
const Tracker = ({ updateTheme }) => {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [mood, setMood] = useState("");
  const [status, setStatus] = useState(null);

  const handleCalculate = () => {
    if (!lastPeriod) return;
    const today = new Date();
    const start = new Date(lastPeriod);
    const diff = differenceInDays(today, start);
    localStorage.setItem("pData", JSON.stringify({ lastPeriod, cycleLength }));

    if (diff > 90) {
      setStatus("irregular");
      updateTheme("pink");
      return;
    }
    if (diff >= 0 && diff <= 5) {
      setStatus("period-now");
      updateTheme("red");
    } else {
      setStatus("normal");
      updateTheme("pink");
    }
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pData"));
    if (saved) {
      setLastPeriod(saved.lastPeriod);
      setCycleLength(saved.cycleLength);
    }
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Period & Mood Tracker
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-gray-600 mb-2 font-medium">
            গত পিরিয়ড কবে শুরু হয়েছিল?
          </label>
          <input
            type="date"
            value={lastPeriod}
            onChange={(e) => setLastPeriod(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-pink-500"
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-2 font-medium">
            সাইকেল কত দিনের?
          </label>
          <input
            type="number"
            value={cycleLength}
            onChange={(e) => setCycleLength(Number(e.target.value))}
            className="w-full p-3 border rounded-lg focus:outline-pink-500"
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-2 font-medium">
            আজকের মুড কেমন?
          </label>
          <div className="flex justify-between gap-2">
            {[
              { icon: <FaSmile />, label: "Happy", color: "text-green-500" },
              { icon: <FaSadTear />, label: "Sad", color: "text-blue-500" },
              { icon: <FaAngry />, label: "Angry", color: "text-red-500" },
              { icon: <FaTint />, label: "Cramps", color: "text-red-800" },
            ].map((m) => (
              <button
                key={m.label}
                onClick={() => setMood(m.label)}
                className={`flex flex-col items-center p-2 rounded-lg border ${mood === m.label ? "bg-gray-100 border-pink-500" : "border-transparent"}`}
              >
                <span className={`text-2xl ${m.color}`}>{m.icon}</span>
                <span className="text-xs text-gray-500">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={handleCalculate}
          className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700 transition"
        >
          আপডেট ও ফলাফল দেখুন
        </button>
      </div>
      {status === "irregular" && (
        <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
          <h3 className="font-bold flex items-center gap-2">
            <FaBan /> পিরিয়ড অনিয়মিত!
          </h3>
          <p className="text-sm mt-2">৯০+ দিন গ্যাপ। দ্রুত ডাক্তার দেখান।</p>
        </div>
      )}
      {status === "period-now" && (
        <div className="mt-6 p-4 bg-red-100 text-red-800 rounded-xl border border-red-300 text-center animate-pulse">
          <h3 className="font-bold text-xl">🩸 Period Active</h3>
          <p>বিশ্রামে থাকুন।</p>
        </div>
      )}
      {status === "normal" && (
        <div className="mt-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 text-center">
          <h3 className="font-bold">✅ সব ঠিক আছে!</h3>
          <p>
            Next Period:{" "}
            {format(
              addDays(new Date(lastPeriod), cycleLength),
              "dd MMMM, yyyy",
            )}
          </p>
        </div>
      )}
    </div>
  );
};

// --- 6. OVULATION PAGE ---
const Ovulation = () => {
  const [data, setData] = useState(null);
  const [mode, setMode] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pData"));
    if (saved) setData(saved);
  }, []);
  const handleReveal = () => {
    setShowResult("loading");
    setTimeout(() => {
      setShowResult("shown");
    }, 2000);
  };

  if (!data)
    return (
      <div className="text-center mt-20 text-gray-500">
        প্রথমে{" "}
        <Link to="/tracker" className="text-pink-600 underline">
          Tracker
        </Link>{" "}
        পেজে তথ্য দিন।
      </div>
    );
  const nextPeriod = addDays(new Date(data.lastPeriod), data.cycleLength);
  const ovulationDay = addDays(nextPeriod, -14);
  const fertileStart = subDays(ovulationDay, 5);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6">
      <h2 className="text-3xl font-bold text-center text-purple-700 mb-8">
        Ovulation & Fertility
      </h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => {
            setMode("baby");
            setShowResult(false);
          }}
          className={`p-6 rounded-xl border-2 flex flex-col items-center gap-3 transition ${mode === "baby" ? "border-purple-600 bg-purple-50" : "border-gray-200 hover:border-purple-300"}`}
        >
          <FaBaby className="text-4xl text-purple-500" />
          <span className="font-bold text-gray-700">বাচ্চা নিতে চাই</span>
        </button>
        <button
          onClick={() => {
            setMode("avoid");
            setShowResult(false);
          }}
          className={`p-6 rounded-xl border-2 flex flex-col items-center gap-3 transition ${mode === "avoid" ? "border-red-500 bg-red-50" : "border-gray-200 hover:border-red-300"}`}
        >
          <FaBan className="text-4xl text-red-500" />
          <span className="font-bold text-gray-700">এখন নিতে চাই না</span>
        </button>
      </div>
      {mode && (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 text-center">
          {showResult === false && (
            <div>
              <p className="text-gray-600 mb-4">তারিখ জানতে ক্লিক করুন</p>
              <button
                onClick={handleReveal}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-bold shadow-lg animate-bounce"
              >
                📅 ফলাফল দেখুন (Watch Ad)
              </button>
              <div className="mt-6 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 font-bold">
                  Google Ad Banner
                </span>
              </div>
            </div>
          )}
          {showResult === "loading" && (
            <div className="py-10">
              <div className="animate-spin h-10 w-10 border-4 border-pink-500 border-t-transparent rounded-full mx-auto"></div>
              <p className="mt-4 text-gray-500">Calculating best dates...</p>
            </div>
          )}
          {showResult === "shown" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {mode === "baby" ? (
                <div className="text-left">
                  <h3 className="text-xl font-bold text-green-600 mb-2">
                    Fertile Window
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-lg font-bold text-gray-800">
                      {format(fertileStart, "dd MMM")} থেকে{" "}
                      {format(ovulationDay, "dd MMM")}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      বাচ্চা নেওয়ার সেরা সময় (৯০% সম্ভাবনা)।
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-left">
                  <h3 className="text-xl font-bold text-red-600 mb-2">
                    Unsafe Days
                  </h3>
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <p className="font-bold text-gray-800 mb-2">
                      {format(fertileStart, "dd MMM")} থেকে{" "}
                      {format(ovulationDay, "dd MMM")} পর্যন্ত মেলামেশা থেকে
                      বিরত থাকুন।
                    </p>
                  </div>
                </div>
              )}
              <div className="mt-6 h-20 bg-gray-100 border border-gray-200 rounded flex items-center justify-center text-xs text-gray-400">
                Bottom Ad Banner
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

// --- 7. FOOTER ---
const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-10 mt-20 text-center">
    <div className="flex justify-center gap-6 mb-4 text-sm font-medium">
      <Link to="/" className="hover:text-white transition">
        Home
      </Link>
      <Link to="/tips" className="hover:text-white transition">
        Health Tips
      </Link>
      <Link to="/privacy" className="hover:text-white transition">
        Privacy Policy
      </Link>
    </div>
    <p className="text-xs text-gray-600">
      © 2026 SheHealth. Consult a doctor for medical decisions.
    </p>
  </footer>
);

// --- MAIN APP COMPONENT ---
function App() {
  const [theme, setTheme] = useState("pink");

  return (
    <Router>
      <div
        className={`min-h-screen transition-colors duration-500 ${theme === "red" ? "bg-red-50" : "bg-pink-50"}`}
      >
        <Navbar theme={theme} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<Tracker updateTheme={setTheme} />} />
          <Route path="/ovulation" element={<Ovulation />} />
          <Route path="/tips" element={<HealthTips />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
