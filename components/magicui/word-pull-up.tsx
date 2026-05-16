"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const defaultItemVariants: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function WordPullUp({
  words,
  className,
  containerVariants = defaultContainerVariants,
  itemVariants = defaultItemVariants,
}: {
  words: string;
  className?: string;
  containerVariants?: Variants;
  itemVariants?: Variants;
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn("flex flex-wrap", className)}
    >
      {words.split(" ").map((word, i) => (
        <motion.span key={i} variants={itemVariants} className="mr-[0.3em]">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
