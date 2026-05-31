import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";

function BuyerDashboard() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-blue-50 dark:bg-gray-800 p-8">
        <h2 className="text-3xl font-bold text-blue-800 dark:text-blue-400 mb-8">
          Buyer Dashboard
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Card title="🔍 Browse Crops" link="/crops" />
          <Card title="📄 My Orders" link="/orders" />
          <Card title="💬 Messages" link="/chat" />
        </div>
      </div>
    </PageWrapper>
  );
}

function Card({ title, link }) {
  return (
    <motion.a
      whileHover={{ scale: 1.05 }}
      href={link}
      className="bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-lg text-center"
    >
      <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400">
        {title}
      </h3>
    </motion.a>
  );
}

export default BuyerDashboard;
