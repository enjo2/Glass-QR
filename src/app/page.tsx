"use client";

import React, { useState, useRef, ChangeEvent } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  Download,
  Upload,
  Link as LinkIcon,
  Check,
  ImageIcon,
  Trash2,
  Palette,
  QrCode
} from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("https://example.com");
  const [fgColor, setFgColor] = useState("#ffffff");
  const [bgColor, setBgColor] = useState("#0f172a");
  const [logo, setLogo] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const downloadQRCode = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "glass-qr-code.png";
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative z-10"
      >
        {/* Left Column: Controls */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none" />

          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <QrCode size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Glass QR
              </h1>
              <p className="text-sm text-slate-400">Premium Code Generator</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* URL Input */}
            <div className="space-y-3">
              <label htmlFor="url-input" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <LinkIcon size={16} className="text-blue-400" />
                Destination URL
              </label>
              <div className="relative group">
                <input
                  id="url-input"
                  type="text"
                  value={url}
                  onChange={handleUrlChange}
                  placeholder="https://example.com"
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 backdrop-blur-sm"
                  aria-label="URL to encode in QR code"
                />
                <button
                  onClick={copyToClipboard}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  title="Copy URL"
                  aria-label="Copy URL to clipboard"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                      >
                        <Check size={16} className="text-emerald-400" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                      >
                        <Copy size={16} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Foreground Color */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Palette size={16} className="text-purple-400" />
                  Code Color
                </label>
                <div className="relative h-12 bg-black/20 border border-white/10 rounded-xl flex items-center px-4 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/50 transition-all duration-300">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Choose QR code foreground color"
                  />
                  <div className="flex items-center gap-3 pointer-events-none">
                    <div
                      className="w-6 h-6 rounded-md shadow-sm border border-white/20"
                      style={{ backgroundColor: fgColor }}
                    />
                    <span className="text-slate-300 font-mono text-sm uppercase">
                      {fgColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Background Color */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Palette size={16} className="text-cyan-400" />
                  Background
                </label>
                <div className="relative h-12 bg-black/20 border border-white/10 rounded-xl flex items-center px-4 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/50 transition-all duration-300">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Choose QR code background color"
                  />
                  <div className="flex items-center gap-3 pointer-events-none">
                    <div
                      className="w-6 h-6 rounded-md shadow-sm border border-white/20"
                      style={{ backgroundColor: bgColor }}
                    />
                    <span className="text-slate-300 font-mono text-sm uppercase">
                      {bgColor}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Logo Upload */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <ImageIcon size={16} className="text-amber-400" />
                Center Logo
              </label>

              {!logo ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-xl hover:bg-white/5 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group group-focus-visible:ring-2 focus-within:ring-2 focus-within:ring-offset-0 focus-within:ring-blue-500/50">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-3 text-slate-400 group-hover:text-blue-400 transition-colors" />
                    <p className="mb-2 text-sm text-slate-400 group-hover:text-slate-300">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-slate-500">SVG, PNG, JPG (Max 2MB)</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    aria-label="Upload logo for QR code center"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/10 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white/10 p-1 flex items-center justify-center">
                      <img src={logo} alt="Uploaded logo" className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Custom Logo</p>
                      <p className="text-xs text-slate-400">Ready to render</p>
                    </div>
                  </div>
                  <button
                    onClick={removeLogo}
                    className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    title="Remove logo"
                    aria-label="Remove uploaded logo"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Preview Output */}
        <div className="flex flex-col items-center justify-center h-full">
          <div className="w-full max-w-sm aspect-square bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 shadow-2xl relative group flex flex-col items-center justify-center mt-4 lg:mt-0">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* QR Code Container */}
            <motion.div
              key={`${url}-${fgColor}-${bgColor}-${logo ? "logo" : "nologo"}`}
              initial={{ scale: 0.95, opacity: 0, filter: "blur(4px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-full h-full flex items-center justify-center"
              ref={qrRef}
            >
              {/* Outer border for the QR code to ensure contrast */}
              <div
                className="p-4 rounded-3xl shadow-xl transition-all duration-300"
                style={{ backgroundColor: bgColor }}
              >
                <div className="rounded-2xl overflow-hidden drop-shadow-sm">
                  <QRCodeCanvas
                    value={url || "https://example.com"}
                    size={240}
                    level="H" // High error correction for logo placement
                    fgColor={fgColor}
                    bgColor={bgColor}
                    style={{ display: "block" }}
                    imageSettings={
                      logo
                        ? {
                            src: logo,
                            height: 60,
                            width: 60,
                            excavate: true, // Removes QR pixels behind the logo
                          }
                        : undefined
                    }
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Download Button */}
          <motion.button
            whileHover={{ scale: 1.02, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={downloadQRCode}
            className="mt-8 flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-semibold shadow-lg shadow-blue-500/25 transition-all w-full max-w-sm justify-center group"
          >
            <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
            Download High-Res PNG
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
}
