import { motion } from "framer-motion";
import { useSelector } from "react-redux";

export default function FirstPage() {
    
  const user = useSelector((store) => store.user );

  return  user && (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-red-700  to-purple-800">
      <motion.h1
        initial={{ opacity: 0, scale: 0, y: -50 }}
        animate={{ opacity: 2, scale: 3, y: 0 }}
        transition={{ duration: 1.7, ease: "easeOut" }}
        className="text-white text-6xl font-extrabold drop-shadow-lg"
      >
        {user.FirstName}
      </motion.h1>
    </div>
  );
}