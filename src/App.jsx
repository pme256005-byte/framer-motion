import "./App.css";
import { motion } from "motion/react";
function App() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 800, 800, 0, 0],
          y: [0, 0, 300, 300, 0],
          rotate: [0, 360, 0, -360, 0],
        }}
        transition={{ duration: 4, delay: 1, repeat: Infinity }}
        className="box"
      ></motion.div>
    </>
  );
}

export default App;
