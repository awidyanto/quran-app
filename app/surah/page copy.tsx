"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { SurahProps } from "../types";

export default function Surahpage() {
  const { data, isLoading, isError } = useQuery<SurahProps[]>({
    queryKey: ["ALL-SURAH"],
    queryFn: async () => {
      const response = await axios.get("https://equran.id/api/v2/surat");
      return response.data.data;
    },
    //retry:false,
    //refetchInterval:60*60 //untuk data yang sifatnya sangat dinamis, membutuhkan retry by interval
    //refetchOnReconnect: true, // misalkan koneksi terputus maka akan tersambung kembali ketika sudah terkoneksi kembali
    //refetchIntervalInBackground:true, //misal di whatsapp, atau menggunakan socket,
    //refetchOnWindowFocus:true
  });

  if (isLoading) {
    return <div>loading...</div>;
  }

  if (isError) {
    return <div>ini error</div>;
  }

  return (
    <div>
      {/* {JSON.stringify(data)} */}
      <ul>
        {data?.map((item) => (
          <li key={`surah-${item.nomor}`}>{item.namaLatin}</li>
        ))}
      </ul>
    </div>
  );
}
