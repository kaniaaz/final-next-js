"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function About() {
  const [dark, setDark] = useState(false);

  const theme = {
    background: dark ? "#2c0d0d" : "#f9f9f9",
    text: dark ? "white" : "black",
    cardBg: dark ? "#6b2c2c" : "#d9bcbc", // ganti putih → warna soft biar ga bg putih
    accent: dark ? "pink" : "maroon",
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        padding: "40px 20px",
        maxWidth: 1000,
        margin: "0 auto",
        background: theme.background,
        color: theme.text,
        minHeight: "100vh",
      }}
    >
      {/* Toggle Mode */}
      <div style={{ textAlign: "right", marginBottom: 20 }}>
        <button
          onClick={() => setDark(!dark)}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "1px solid",
            cursor: "pointer",
            background: "transparent",
            color: theme.text,
          }}
        >
          {dark ? "🌙 dark" : "☀️ light"}
        </button>
      </div>

      <h1
        style={{
          textAlign: "center",
          color: theme.accent,
          marginBottom: 40,
        }}
      >
        About Me
      </h1>

      {/* Biodata */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          alignItems: "center",
          background: theme.cardBg,
          padding: 20,
          borderRadius: 12,
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          marginBottom: 40,
        }}
      >
        <div>
          <h2 style={{ color: theme.accent }}>About Tjania</h2>
          <p>
            Hi Guyss, aku Adristy Nathania K, biasa dipanggil Thania or
            panggilan tersendiri yg udh akrab. Aku lahir di Malang, 21 Desember
            2008. Aku suka bgtt nonton film aplgi film dr spain or somth like yg
            berbau cowo luar WKWKWK. Hobi aku itu Tidur, Nonton, Main dll.
          </p>
        </div>

        
      </motion.div>

      {/* Hal yang disuka */}
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>My Fav</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
          marginBottom: 40,
        }}
      >
        {[
          {
            title: "OFC KOPIII!!! ",
            desc: "Kopi kalo jadi orang mungkin ak nikahin kali yh?, aplg butterscoth sea salt latte...",
          },
          {
            title: "Muterin Malang",
            desc: "Malang tu waktu malem bagus bgtt, lg stres trs muterin mlg tu kaya syarat buat hidup waras",
          },
          {
            title: "Baliiiii",
            desc: "sunset bali tu gapernah gagal! ke bali jg slh satu syarat buat waras gsih...",
          },
        ].map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              background: theme.cardBg,
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              color: theme.text,
            }}
          >
            <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Hal yang nggak disuka */}
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Hal yang plg big no or ew??
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {[
          {
            title: "Tidur lampu nyala?????",
            desc: "mata klean aneh kh????? nyala kek gt ap ga sakit.",
          },
          {
            title: "Org sirik",
            desc: "Sirik amt sik idup luwh.",
          },
          {
            title: "Org yg ngakegetin",
            desc: "njs jgn kek gt  donk",
          },
        ].map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              background: theme.cardBg,
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              color: theme.text,
            }}
          >
            <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
