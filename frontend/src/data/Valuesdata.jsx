import { FaHandsHelping, FaCheckCircle, FaBookOpen, FaUsers, FaFlag, FaLightbulb, FaProjectDiagram } from "react-icons/fa";

export const values = [
  {
    id: 1,
    icon: <FaHandsHelping className="text-xl text-white" />,
    title: "Berorientasi Pelayanan",
    description:
      "Komitmen memberikan pelayanan prima demi kepuasan masyarakat / Pengguna Layanan.",
    modalContent: {
      keyword: "Solutif, Tulus, Sepenuh Hati",
      guidelines: [
        {
          title: "Memahami dan memenuhi kebutuhan masyarakat",
          behaviors: [
            "Melayani kebutuhan penerima layanan sesuai standar pelayanan (tepat waktu, sesuai SOP, tepat sasaran dan transparan).",
            "Melayani masyarakat / Pengguna layanan sesuai tupoksi.",
            "Tidak diskriminatif dalam memberikan pelayanan.",
            "Mengutamakan kepuasan penerima layanan.",
          ],
          avoid: [
            "Mempersulit dan pilih kasih",
            "Bicara tidak sopan",
            "Tidak memiliki kompetensi dalam melayani",
            "Bersikap merendahkan orang lain",
            "Melayani tidak sesuai SOP",
            "Menerima suap",
            "Melayani tidak tulus dan ikhlas",
          ],
        },
        {
          title: "Ramah, cekatan, solutif dan dapat diandalkan",
          behaviors: [
            "Mengucapkan salam dan sapa saat melayani.",
            "Menjunjung tinggi etika.",
            "Tuntas dalam melaksanakan pekerjaan.",
            "Menyediakan informasi yang aktual dan akurat.",
            "Menyelesaikan keluhan masyarakat dengan pendekatan komunikasi yang persuasif.",
          ],
          avoid: [
            "Mempersulit dan pilih kasih",
            "Bicara tidak sopan",
            "Tidak memiliki kompetensi dalam melayani",
            "Bersikap merendahkan orang lain",
            "Melayani tidak sesuai SOP",
            "Menerima suap",
            "Melayani tidak tulus dan ikhlas",
          ],
        },
        {
          title: "Melakukan perbaikan tiada henti",
          behaviors: [
            "Memanfaatkan teknologi sebagai alat untuk meningkatkan kinerja.",
            "Melakukan pembandingan untuk mendapatkan wawasan dalam rangka peningkatan kualitas pelayanan.",
            "Menerima kritik, saran dari penerima layanan.",
            "Melakukan evaluasi layanan dan meningkatkan kualitas layanan secara berkesinambungan.",
          ],
          avoid: [
            "Mempersulit dan pilih kasih",
            "Bicara tidak sopan",
            "Tidak memiliki kompetensi dalam melayani",
            "Bersikap merendahkan orang lain",
            "Melayani tidak sesuai SOP",
            "Menerima suap",
            "Melayani tidak tulus dan ikhlas",
          ],
        },
      ],
    },
  },

//   next

{
    id: 2,
    icon: <FaCheckCircle className="text-xl text-white" />,
    title: "Akuntabel",
    description:
      "Bertanggung jawab atas kepercayaan yang diberikan.",
    modalContent: {
      keyword: "	Integritas, Konsisten, Dapat Dipercaya",
      guidelines: [
        {
          title: "	Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi",
          behaviors: [
            "Disiplin, konsisten merealisasikan target kinerja.",
            "Memenuhi janji dan komitmen melaksanakan pekerjaan sesuai dengan prosedur dan ketentuan yang berlaku.",
            "TBertanggung jawab atas hasil kerja dan bersedia dievaluasi",
          ],
          avoid: [
            "Memberikan data dan informasi yang tidak benar",
            "Melaksanakan tugas dan kegiatan yang tidak sesuai dengan aturan yang berlaku",
            "Tidak melaksanakan tugas yang diberikan pimpinan",
          ],
        },
        {
          title: "	Menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif dan efisien",
          behaviors: [
            "Memanfaatkan fasilitas negara sesuai dengan peruntukannya.",
            "Mencari alternatif cara penggunaan sarana prasarana, bahan dan alat kerja yang lebih hemat.",
            "	Memahami konsekuensi hukum dan mematuhi penggunaan barang / aset negara.",
          ],
         avoid: [
            "Memberikan data dan informasi yang tidak benar",
            "Melaksanakan tugas dan kegiatan yang tidak sesuai dengan aturan yang berlaku",
            "Tidak melaksanakan tugas yang diberikan pimpinan",
          ],
        },
        {
          title: "	Tidak menyalahkan gunakan kewenangan jabatan.",
          behaviors: [
            "Profesional dalam bekerja, mementingkan kepentingan umum dan tidak terpengaruh kepentingan pribadi, kelompok dan golongan tertentu.",
            "Melakukan pembandingan untuk mendapatkan wawasan dalam rangka peningkatan kualitas pelayanan.",
            "Menerima kritik, saran dari penerima layanan.",
            "Mengambil keputusan dengan obyektif saat terjadi konflik kepentingan.",
          ],
           avoid: [
            "Memberikan data dan informasi yang tidak benar",
            "Melaksanakan tugas dan kegiatan yang tidak sesuai dengan aturan yang berlaku",
            "Tidak melaksanakan tugas yang diberikan pimpinan",
          ],
        },
      ],
    },
  },
//   3
{
    id: 3,
    icon: <FaBookOpen className="text-xl text-white" />,
    title: "Kompeten",
    description:
      "Terus belajar dan mengembangkan kapasitas",
    modalContent: {
      keyword: "Spesialis, kinerja terbaik, terus belajar",
      guidelines: [
        {
          title: "Meningkatkan kompetensi diri untuk menjawab tantangan yang selalu berubah",
          behaviors: [
            "Mengikuti pelatihan dan kegiatan yang mendukung untuk peningatan kompetensi.",
            "Bertukar piliran dan berdiskusi dengan rekan kerja, bawahan dan atasan.",
            "Belajar secara mandiri maupun kolaboratif dengan antusias.",
          ],
          avoid: [
            "Tidak meningkatkan kompetensi",
            "Melaksanakan tugas tidak tepat waktu",
            "Tiidak bertanggung jawab atas pekerjaan",
            "Membiarkan masalah berulang tanpa mencari solusi",
            "Tidak mau berdiskusi dan bertukar ilmu pengetahuan",
          ],
        },
        {
          title: "	Membantu orang lain belajar",
          behaviors: [
            "Mempelopori suatu kegiatan pengkatan kompetensi.",
            "Membagikan pengetahuan dan pengalaman melalui diskusi, dialog dengan rekan kerja, bawahan dan atasan.",
            "Memberikan kesempatan orang lain untuk menyampaikan pendapat.",
          ],
          avoid: [
            "Tidak meningkatkan kompetensi",
            "Melaksanakan tugas tidak tepat waktu",
            "Tiidak bertanggung jawab atas pekerjaan",
            "Membiarkan masalah berulang tanpa mencari solusi",
            "Tidak mau berdiskusi dan bertukar ilmu pengetahuan",
          ],
        },
        {
          title: "Melaksanakan tugas dengan kualitas terbaik.",
          behaviors: [
            "Menyelesaian tugas dengan tuntas dan dapat diandalkan.",
            "Menjalankan seluruh peraturan manajemen ASN yang berlaku.",
            "Mengevaluasi peningkatan kinerja diri.",
          ],
           avoid: [
            "Tidak meningkatkan kompetensi",
            "Melaksanakan tugas tidak tepat waktu",
            "Tiidak bertanggung jawab atas pekerjaan",
            "Membiarkan masalah berulang tanpa mencari solusi",
            "Tidak mau berdiskusi dan bertukar ilmu pengetahuan",
          ],
        },
      ],
    },
  },
//   4
{
    id: 4,
    icon: <FaUsers className="text-xl text-white" />,
    title: "Harmonis",
    description:
      "Saling peduli dan menghargai perbedaan",
    modalContent: {
      keyword: "Ringan tangan, empati dan keberagaman",
      guidelines: [
        {
          title: "Menghargai setiap orang apapun latar belakangnya",
          behaviors: [
            "Berlaku adil kepada setiap orang tanpa memandang kedudukan, jabatan, latar belakang, suku, agama, ras dan jenis kelamin.",
            "Bekerjasama dengan individu atau semua orang dengan latar belakang berbeda.",
            "Menjaga hubungan yang baik dengan rekan kerja, atasan, bawahan dan stakeholder.",
          ],
          avoid: [
            "Berbicara mengandung SARA",
            "Berbuat tindakan tercela",
            "Merendahkan orang lain",
            "Acuh tak acuh terhadap permasalahan orang lain",
            "Tidak peduli atas kebersihan dan kenyamanan lingkungan kerja",
          ],
        },
        {
          title: "Suka menolong orang lain",
          behaviors: [
            "Memberikan kesempatan dan pembantu pegawai lainnya menemukan peluang untuk mengembangkan diri.",
            "Berkomitmen menyelesaikan tugas tim secara bersama-sama.",
            "Menyelesaikan konflik di antara rekan kerja, atasan dan bawahan dengan netral.",
          ],
          avoid: [
            "Berbicara mengandung SARA",
            "Berbuat tindakan tercela",
            "Merendahkan orang lain",
            "Acuh tak acuh terhadap permasalahan orang lain",
            "Tidak peduli atas kebersihan dan kenyamanan lingkungan kerja",
          ],
        },
        {
          title: "Membangun lingkungan kerja yang kondusif.",
          behaviors: [
            "Menjalin komunikasi yang baik dengan semua pegawai (menjaga silahturahmi).",
            "Membuat lingkungan kerja bersih dan nyaman.",
            "Menyampaikan informasi (data), pikiran atau pendapat dengan jelas, singkat dan tepat dengan menggunakan cara/media yang sesuai dan mengikuti alur yang logis.",
          ],
           avoid: [
            "Berbicara mengandung SARA",
            "Berbuat tindakan tercela",
            "Merendahkan orang lain",
            "Acuh tak acuh terhadap permasalahan orang lain",
            "Tidak peduli atas kebersihan dan kenyamanan lingkungan kerja",
          ],
        },
      ],
    },
  },
//   5
{
    id: 5,
    icon: <FaFlag className="text-xl text-white" />,
    title: "Loyal",
    description:
      "Berdedikasi dan mengutamakan kepentingan Bangsa dan Negara",
    modalContent: {
      keyword: "Komitmen, Dedikasi, Kontribusi",
      guidelines: [
        {
          title: "Memegang teguh ideologi Pancasila dan UUD Negara RI Tahun 1945",
          behaviors: [
            "Mentaati, mengamalkan Pancasila dan UUD 1945 dan menjadikan acuan dalam bekerja dan pengambilan keputusan.",
            "Bersedia dan bersungguh-sungguh bekerja, melaksanakan tusi untuk peningkatan kualitas kinerja Organisasi.",
            "Bersedia melakukan internalisasi, sosialisasi Pancasila dan UUD 1945 pada kegiatan yang diampuh.",
          ],
          avoid: [
            "Tidak taat terhadap peraturan yang berlaku",
            "Tidak menjalankan perintah pimpinan",
            "Bekerja semaunya sendiri",
          ],
        },
        {
          title: "Setia kepada NKRI dan Pemerintah yang sah",
          behaviors: [
            "Memahami model pemerintahan, kondisi politik sebagai pengetahuan sub-ordinasi perintah atau arahan dari Pimpinan.",
            "Bekerja untuk kepentingan Negara.",
            "Taat pada perintah yang berjenjang dari atasan langsung hingga jabatan tertinggi untuk kepentingan pembangunan.",
          ],
        avoid: [
            "Tidak taat terhadap peraturan yang berlaku",
            "Tidak menjalankan perintah pimpinan",
            "Bekerja semaunya sendiri",
          ],
        },
        {
          title: "Menjaga nama baik sesama ASN, Pimpinan, Instansi dan Negara. Serta menjaga rahasia jabatan dan negara.",
          behaviors: [
            "Mencegah situasi yang mengancam rahasia jabatan dan Negara.",
            "Menjaga rahasia jabatan dan rahasia Negara.",
            "Berperilaku yang melindungi nama baik serta citra ASN, Pimpinan maupun Instansi.",
          ],
          avoid: [
            "Tidak taat terhadap peraturan yang berlaku",
            "Tidak menjalankan perintah pimpinan",
            "Bekerja semaunya sendiri",
          ],
        },
      ],
    },
  },
//   6
{
    id: 6,
    icon: <FaLightbulb className="text-xl text-white" />,
    title: "Adaptif",
    description:
      "Terus berinovasi dan antusias dalam menggerakkan serta menghadapi perubahan",
    modalContent: {
      keyword: "Inovatif, Antusias, Proaktif dan Agile",
      guidelines: [
        {
          title: "Cepat menyesuaikan diri menghadapi perubahan",
          behaviors: [
            "Siap menghadapi perubahan termasuk mitigasi resiko yang mungkin terjadi akibat adanya perubahan.",
            "Beradaptasi dari rutinitas menjadi hal baru.",
            "Menyesuaikan cara kerja dengan menerapkan metode baru.",
          ],
          avoid: [
            "Resisten terhadap perubahan",
            "Hanya melakukan rutinitas, tidak ada inovasi",
            "Tidak tahu peran strategisnya dalam organisasi",
            "Cenderung menyalahkan sistem",
            "Merasa pekerjaan tidak ada masalah",
            "Berpuas diri dengan kondisi yang ada",
            "Merasa nyaman dengan kondisi",
            "Tidak ada perbaikan dari cara bekerja",
          ],
        },
        {
          title: "Terus berinovasi dan mengembangkan kreativitas",
          behaviors: [
            "Bersedia membantu pegawai lain dalam melaksanakan perubahan.",
            "Menjadi pelopor perubahan, Role Model.",
            "	Membangun inovasi untuk mempermudah pelaksanaan tusi.",
          ],
        avoid: [
            "Resisten terhadap perubahan",
            "Hanya melakukan rutinitas, tidak ada inovasi",
            "Tidak tahu peran strategisnya dalam organisasi",
            "Cenderung menyalahkan sistem",
            "Merasa pekerjaan tidak ada masalah",
            "Berpuas diri dengan kondisi yang ada",
            "Merasa nyaman dengan kondisi",
            "Tidak ada perbaikan dari cara bekerja",
          ],
        },
        {
          title: "Bertindak proaktif.",
          behaviors: [
            "Merubah kebiasan dari manual ke digital.",
            "Proaktif dalam mengembangkan hal-hal baru guna mempermudah tusi.",
            "	Aktif mengimplementasikan kebijakan dan informasi baru yang bermanfaat bagi organisasi.",
          ],
          avoid: [
            "Resisten terhadap perubahan",
            "Hanya melakukan rutinitas, tidak ada inovasi",
            "Tidak tahu peran strategisnya dalam organisasi",
            "Cenderung menyalahkan sistem",
            "Merasa pekerjaan tidak ada masalah",
            "Berpuas diri dengan kondisi yang ada",
            "Merasa nyaman dengan kondisi",
            "Tidak ada perbaikan dari cara bekerja",
          ],
        },
      ],
    },
  },

//   7
{
    id: 7,
    icon: <FaProjectDiagram className="text-xl text-white" />,
    title: "Kolaboratif",
    description:
      "Membangun kerja sama yang sinergis sesama ASN",
    modalContent: {
      keyword: "Menurunkan ego, rendah hati, sinergis dan kerja sama",
      guidelines: [
        {
          title: "Memberi kesempatan kepada berbagai pihak untuk berkontribusi",
          behaviors: [
            "Aktif melaksanakan komunikasi formal dan informal pada berbagai pihak.",
            "Menerima pendapat dan saran dalam menyelesaikan pekerjaan.",
            "Bersedia bekerja sama dengan berbagai pihak untuk meningkatkan kualitas kinerja.",
          ],
          avoid: [
            "Mengedepankan ego sektoral",
            "Bekerja sendirian tanpa meminta masukan orang lain",
            "Bekerja karena ingin dipuji Pimpinan",
            "Menunda pekerjaan",
          ],
        },
        {
          title: "Terbuka dalam bekerja sama untuk menghasilkan nilai tambah",
          behaviors: [
            "Memberikan data/informasi yang akurat untuk kinerja tim.",
            "Melaksanakan tugas tim dengan baik.",
            "Berbagi informasi yang relevan atau bermanfaat pada anggota tim.",
          ],
        avoid: [
            "Mengedepankan ego sektoral",
            "Bekerja sendirian tanpa meminta masukan orang lain",
            "Bekerja karena ingin dipuji Pimpinan",
            "Menunda pekerjaan",
          ],
        },
        {
          title: "Menggerakkan pemanfaatan berbagai sumber daya untuk tujuan bersama.",
          behaviors: [
            "Mengidentifikasi berbagai sumber daya yang diperlukan untuk mencapai tujuan bersama.",
            "Mengoptimalkan pemanfaatan sumber daya eksternal maupun internal untuk mendukung tujuan organisasi..",
            "Mengantisipasi hambatan dan mencari solusi yang optimal.",
          ],
          avoid: [
            "Mengedepankan ego sektoral",
            "Bekerja sendirian tanpa meminta masukan orang lain",
            "Bekerja karena ingin dipuji Pimpinan",
            "Menunda pekerjaan",
          ],
        },
      ],
    },
  },

];
