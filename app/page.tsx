"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { useState, useEffect } from "react";

// Define the shape of Surah data with TypeScript
interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  arti: string;
}

// Definisikan struktur data untuk Bookmark
interface Bookmark {
  surahNumber: number;
  surahName: string;
  ayatNumber: number;
}

export default function HomePage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  const {
    data: surahList,
    isLoading,
    isError,
  } = useQuery<Surah[]>({
    queryKey: ["daftar-surah"], // Unique key for this data
    queryFn: async () => {
      // Function to fetch data
      const response = await axios.get("https://equran.id/api/v2/surat");
      return response.data.data;
    },
  });

  // Ambil semua bookmark dari localStorage saat data surah dimuat
  useEffect(() => {
    if (surahList) {
      const allBookmarks: Bookmark[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith("surah-") && key?.endsWith("-bookmark")) {
          const surahNumber = key.split("-")[1];
          const ayatNumber = localStorage.getItem(key);

          if (surahNumber && ayatNumber) {
            const surah = surahList.find(
              (s) => s.nomor === Number(surahNumber)
            );
            if (surah) {
              allBookmarks.push({
                surahNumber: Number(surahNumber),
                surahName: surah.namaLatin,
                ayatNumber: Number(ayatNumber),
              });
            }
          }
        }
      }
      setBookmarks(allBookmarks);
    }
  }, [surahList]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (isError || !surahList) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg">
            Terjadi kesalahan saat memuat data!
          </p>
          <p className="text-slate-400 mt-2">Silakan coba lagi nanti.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <main className="container mx-auto p-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">{"Al-Qur'an"}</h1>
          <p className="text-slate-400">
            Daftar Surah {"Al-Qur'an"} dengan Terjemahan Indonesia
          </p>
        </div>

        {/* --- */}

        {/* Tampilan Bookmark di Halaman Utama */}
        {bookmarks.length > 0 && (
          <div className="mb-8 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-yellow-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z" />
              </svg>
              Bookmark Tersimpan
            </h2>
            <div className="space-y-4">
              {bookmarks.map((bookmark, index) => (
                <div
                  key={index}
                  className="bg-yellow-900 text-yellow-200 p-4 rounded-lg flex items-center justify-between border border-yellow-700"
                >
                  <span className="font-medium">
                    **Surah {bookmark.surahName}** • Ayat ke-
                    {bookmark.ayatNumber}
                  </span>
                  <Link
                    href={`/surah/${bookmark.surahNumber}`}
                    className="px-4 py-2 bg-yellow-700 hover:bg-yellow-600 rounded-lg text-white font-semibold transition-colors"
                  >
                    Lanjutkan Bacaan
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {surahList?.map((surah) => (
            <Link
              key={surah.nomor}
              href={`/surah/${surah.nomor}`}
              className="block p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200 border border-slate-700 hover:border-slate-600"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-12 w-12 bg-slate-700 rounded-full text-sm font-bold">
                    {surah.nomor}
                  </div>
                  <div>
                    <h2 className="font-bold text-lg">{surah.namaLatin}</h2>
                    <p className="text-sm text-slate-400">{surah.arti}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {surah.jumlahAyat} ayat
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xl text-slate-300">
                    {surah.nama}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
