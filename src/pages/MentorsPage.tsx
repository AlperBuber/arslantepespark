import { useEffect } from "react";
import { Linkedin } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import ContactFooter from "@/components/site/ContactFooter";
import Section from "@/components/site/Section";

import adnanFatihKocamaz from "@/assets/mentors/adnan-fatih-kocamaz.jpg";
import ahmetRizaBalim from "@/assets/mentors/ahmet-riza-balim.jpg";
import ahmetYasagan from "@/assets/mentors/ahmet-yasagan.jpg";
import alperOnar from "@/assets/mentors/alper-onar.jpg";
import aytulErcil from "@/assets/mentors/aytul-ercil.jpg";
import barisKarakullukcu from "@/assets/mentors/baris-karakullukcu.png";
import cagatayKaanKaratas from "@/assets/mentors/cagatay-kaan-karatas.jpg";
import emreGuzer from "@/assets/mentors/emre-guzer.jpg";
import enginSatana from "@/assets/mentors/engin-satana.jpg";
import erdemMumtazHacipasaoglu from "@/assets/mentors/erdem-mumtaz-hacipasaoglu.jpg";
import erkanBahce from "@/assets/mentors/erkan-bahce.jpg";
import fatmaBetulAksogan from "@/assets/mentors/fatma-betul-aksogan.jpg";
import furkanOzpolat from "@/assets/mentors/furkan-ozpolat.jpg";
import gokhanTuncel from "@/assets/mentors/gokhan-tuncel.jpg";
import gonulKamali from "@/assets/mentors/gonul-kamali.jpg";
import gulsahCakir from "@/assets/mentors/gulsah-cakir.jpg";
import hacerIlhan from "@/assets/mentors/hacer-ilhan.jpg";
import hakanErkus from "@/assets/mentors/hakan-erkus.jpg";
import halilAgah from "@/assets/mentors/halil-agah.jpg";
import hasanYilmaz from "@/assets/mentors/hasan-yilmaz.jpg";
import hurcanCoskun from "@/assets/mentors/hurcan-coskun.jpg";
import ibrahimElbasi from "@/assets/mentors/ibrahim-elbasi.jpg";
import ibrahimGezer from "@/assets/mentors/ibrahim-gezer.jpg";
import inalcanGulec from "@/assets/mentors/inalcan-gulec.jpg";
import ismailHaznedar from "@/assets/mentors/ismail-haznedar.png";
import kadirCanKirkoyun from "@/assets/mentors/kadir-can-kirkoyun.jpg";
import kubraAslanYilmaz from "@/assets/mentors/kubra-aslan-yilmaz.jpg";
import mehmetOlmez from "@/assets/mentors/mehmet-olmez.jpg";
import merveSusutKurc from "@/assets/mentors/merve-susut-kurc.png";
import mineDedekoca from "@/assets/mentors/mine-dedekoca.jpg";
import mustafaAtes from "@/assets/mentors/mustafa-ates.jpg";
import mustafaTecdelioglu from "@/assets/mentors/mustafa-tecdelioglu.jpg";
import nehirKalaycioglu from "@/assets/mentors/nehir-kalaycioglu.jpg";
import nevraDuyguDuru from "@/assets/mentors/nevra-duygu-duru.jpg";
import osmanYagiz from "@/assets/mentors/osman-yagiz.jpg";
import omerHantal from "@/assets/mentors/omer-hantal.jpg";
import ozcanCavus from "@/assets/mentors/ozcan-cavus.jpg";
import ozgeOzturk from "@/assets/mentors/ozge-ozturk.jpg";
import ozgurBercin from "@/assets/mentors/ozgur-bercin.jpg";
import perihanCelik from "@/assets/mentors/perihan-celik.jpg";
import sadikKoseoglu from "@/assets/mentors/sadik-koseoglu.jpg";
import selimAgca from "@/assets/mentors/selim-agca.jpg";
import selimYazici from "@/assets/mentors/selim-yazici.jpg";
import selmaBahcivanoglu from "@/assets/mentors/selma-bahcivanoglu.jpg";
import serhatSener from "@/assets/mentors/serhat-sener.jpg";
import sibelSoyakEsder from "@/assets/mentors/sibel-soyak-esder.png";
import tanselKaya from "@/assets/mentors/tansel-kaya.png";
import tarikSonmez from "@/assets/mentors/tarik-sonmez.jpg";
import timurSirt from "@/assets/mentors/timur-sirt.jpg";
import tolgaBildirici from "@/assets/mentors/tolga-bildirici.jpg";
import tuncBerkman from "@/assets/mentors/tunc-berkman.jpg";
import unalAslan from "@/assets/mentors/unal-aslan.jpg";
import utkuGokkaya from "@/assets/mentors/utku-gokkaya.jpg";
import yektaPektas from "@/assets/mentors/yekta-pektas.jpg";

interface Mentor {
  name: string;
  role: string;
  linkedin?: string;
  photo?: string;
}

const mentors: Mentor[] = [
  {
    name: "Prof. Dr. Adnan Fatih Kocamaz",
    role: "İnönü Üniversitesi, Akademisyen",
    photo: adnanFatihKocamaz,
  },
  {
    name: "Ahmet Rıza Balım",
    role: "Dijitalpark Teknokent - Teknoloji Transfer Ofisleri Uzmanı",
    linkedin: "https://www.linkedin.com/in/ahmet-r%C4%B1za-bal%C4%B1m-26841347/",
    photo: ahmetRizaBalim,
  },
  {
    name: "Ahmet Yasagan",
    role: "YASAGAN Uluslararası Danışmanlık, Danışman",
    linkedin: "https://www.linkedin.com/in/yasagan/",
    photo: ahmetYasagan,
  },
  {
    name: "Alper Onar",
    role: "BBO Legal, Ortak",
    linkedin: "https://www.linkedin.com/in/alper-onar-452a5558/",
    photo: alperOnar,
  },
  {
    name: "Aytül Erçil",
    role: "Vispera A.Ş. Ortağı, Eş-CEO ve Yönetim Kurulu Başkanı",
    linkedin: "https://www.linkedin.com/in/aytul-ercil-b833b43/",
    photo: aytulErcil,
  },
  {
    name: "Barış Karakullukçu",
    role: "Yapay Zeka ve Teknoloji Derneği Yönetim Kurulu Başkanı ve AIONIRE Kurucusu",
    linkedin: "https://www.linkedin.com/in/baris-karakullukcu/",
    photo: barisKarakullukcu,
  },
  {
    name: "Çağatay Kaan Karataş",
    role: "Tingz, Kurucu Ortak",
    linkedin: "https://www.linkedin.com/in/cagataykaankaratas/",
    photo: cagatayKaanKaratas,
  },
  {
    name: "Emre Güzer",
    role: "Lidio, Kurucu Ortak & Genel Müdür",
    linkedin: "https://www.linkedin.com/in/emreguzer/",
    photo: emreGuzer,
  },
  {
    name: "Erdem Mümtaz Hacıpaşaoğlu",
    role: "Vircon Legal, Teknoloji & Girişim Hukukçusu",
    linkedin: "https://www.linkedin.com/in/mumtazhacipasaoglu/",
    photo: erdemMumtazHacipasaoglu,
  },
  {
    name: "Prof. Dr. Erkan Bahçe",
    role: "İnönü Üniversitesi, Akademisyen",
    linkedin: "https://www.linkedin.com/in/erkan-bahce-40892399/",
    photo: erkanBahce,
  },
  {
    name: "Av. Dr. Fatma Betül Aksoğan",
    role: "Aksoğan Hukuk Bürosu, Arabulucu Avukat",
    photo: fatmaBetulAksogan,
  },
  {
    name: "Furkan Özpolat",
    role: "Malatya Teknokent Uzmanı",
    linkedin: "https://www.linkedin.com/in/furkan-%C3%B6zpolat-a2312a284/",
    photo: furkanOzpolat,
  },
  {
    name: "Prof. Dr. Gökhan Tuncel",
    role: "İnönü Üniversitesi, Akademisyen",
    photo: gokhanTuncel,
  },
  {
    name: "Gönül Kamali",
    role: "KG&BG Group Kurucu Ortağı & THINK BIG Digital Solutions Genel Müdürü",
    linkedin: "https://www.linkedin.com/in/g%C3%B6n%C3%BCl-kamali-a8157b3/",
    photo: gonulKamali,
  },
  {
    name: "Gülşah Çakır",
    role: "XMind Studio, Kurucu",
    linkedin: "https://www.linkedin.com/in/gulsahcakir/",
    photo: gulsahCakir,
  },
  {
    name: "Hacer İlhan",
    role: "Mimsan Grup, Yönetim Kurulu Üyesi ve Satış & Pazarlama Müdürü",
    linkedin: "https://www.linkedin.com/in/hacer-ilhan-96983a92/",
    photo: hacerIlhan,
  },
  {
    name: "Prof. Dr. Hakan Erkuş",
    role: "İnönü Üniversitesi, Akademisyen",
    linkedin: "https://www.linkedin.com/in/hakan-erkus-95180139",
    photo: hakanErkus,
  },
  {
    name: "Halil Agah",
    role: "Türk Müşavir Mühendisler ve Mimarlar Birliği, Genel Sekreter",
    linkedin: "https://www.linkedin.com/in/halil-agah-21ba30b/",
    photo: halilAgah,
  },
  {
    name: "Doç. Dr. Hasan Yılmaz",
    role: "Malatya Teknokent Genel Müdürü",
    linkedin: "https://www.linkedin.com/in/hasan-y%C4%B1lmaz-7a3b57210/",
    photo: hasanYilmaz,
  },
  {
    name: "Hürcan Coşkun",
    role: "Kredico, Genel Müdür",
    linkedin: "https://www.linkedin.com/in/hurcan-coskun-6508b15/",
    photo: hurcanCoskun,
  },
  {
    name: "Prof. Dr. İbrahim Gezer",
    role: "İnönü Üniversitesi, Akademisyen",
    photo: ibrahimGezer,
  },
  {
    name: "Dr. İbrahim H. Elbaşı",
    role: "H2O Yatırım, Genel Ortak",
    linkedin: "https://www.linkedin.com/in/ibrahimelbasi/",
    photo: ibrahimElbasi,
  },
  {
    name: "İnalcan Güleç",
    role: "Eksim Ventures, Kıdemli Girişim Sermayesi Yatırımcısı",
    linkedin: "https://www.linkedin.com/in/inalcangulec/",
    photo: inalcanGulec,
  },
  {
    name: "İsmail Haznedar",
    role: "Stratejik İşler - Stratejist & Yönetim Danışmanı (CMC)",
    linkedin: "https://www.linkedin.com/in/ihaznedar/",
    photo: ismailHaznedar,
  },
  {
    name: "Kadir Can Kırkoyun",
    role: "Üretken Akademi, Kurucu Ortak ve Genel Müdür",
    linkedin: "https://www.linkedin.com/in/kadircankirkoyun/",
    photo: kadirCanKirkoyun,
  },
  {
    name: "Dr. Kübra Aslan Yılmaz",
    role: "Malatya Turgut Özal Üniversitesi, Akademisyen",
    linkedin: "https://www.linkedin.com/in/dr-k%C3%BCbra-aslan-y%C4%B1lmaz-96a5a3105",
    photo: kubraAslanYilmaz,
  },
  {
    name: "M. Engin Satana",
    role: "Dopigo, Kurucu Ortak & Genel Müdür",
    linkedin: "https://www.linkedin.com/in/m-engin-satana-7208054/",
    photo: enginSatana,
  },
  {
    name: "Doç. Dr. Mehmet Ölmez",
    role: "İnönü Üniversitesi Teknoloji Transfer Ofisi, Üniversite Sanayi İşbirliği Uzmanı",
    photo: mehmetOlmez,
  },
  {
    name: "Merve Şuşut Kurç",
    role: "Lookup, İnsan Kaynakları Danışmanı",
    linkedin: "https://www.linkedin.com/in/merve-%C5%9Fu%C5%9Fut-kur%C3%A7-3749a6236/",
    photo: merveSusutKurc,
  },
  {
    name: "Mine Dedekoca",
    role: "HappyWork Studio, Kurucu",
    linkedin: "https://www.linkedin.com/in/minededekoca/",
    photo: mineDedekoca,
  },
  {
    name: "Prof. Dr. Mustafa Ateş",
    role: "Medicana Zincirlikuyu Hastanesi, Genel Cerrahi Uzmanı",
    photo: mustafaAtes,
  },
  {
    name: "Mustafa Tecdelioğlu",
    role: "Çetin Cıvata, Yönetim Kurulu Başkanı",
    linkedin: "https://www.linkedin.com/in/mustafa-tecdelio%C4%9Flu-41aa5b211/",
    photo: mustafaTecdelioglu,
  },
  {
    name: "Nehir Kalaycıoğlu",
    role: "Girişimci ve Üst Düzey Yönetici",
    linkedin: "https://www.linkedin.com/in/nehirkalaycioglu/",
    photo: nehirKalaycioglu,
  },
  {
    name: "Nevra Duygu Duru",
    role: "B-Connector, Arslantepe Spark Program Direktörü",
    linkedin: "https://www.linkedin.com/in/nevraduyguduru/",
    photo: nevraDuyguDuru,
  },
  {
    name: "Osman Yağız",
    role: "Ekomaxi, Genel Müdür",
    linkedin: "https://www.linkedin.com/in/osman-yagiz-91564242/",
    photo: osmanYagiz,
  },
  {
    name: "Ömer Hantal",
    role: "Melek Yatırımcı, İnovasyon ve Strateji Elçisi",
    linkedin: "https://www.linkedin.com/in/omer-hantal/",
    photo: omerHantal,
  },
  {
    name: "Özcan Çavuş",
    role: "Dativa, Kurucu",
    linkedin: "https://www.linkedin.com/in/ozcancavus/",
    photo: ozcanCavus,
  },
  {
    name: "Dr. Özge Öztürk",
    role: "İnönü Üniversitesi Teknoloji Transfer Ofisi, Türk Patent ve Marka Kurumu Sınai Mülkiyet Danışmanı",
    linkedin: "https://www.linkedin.com/in/dr-%C3%B6zge-%C3%B6zt%C3%BCrk-25b838111/",
    photo: ozgeOzturk,
  },
  {
    name: "Özgür Berçin",
    role: "Kolay Gelsin, Strateji ve Büyüme Direktörü",
    linkedin: "https://www.linkedin.com/in/ozgurbercin/",
    photo: ozgurBercin,
  },
  {
    name: "Perihan Çelik",
    role: "Malatya Teknokent, Genel Koordinatör",
    linkedin: "https://www.linkedin.com/in/perihan-%C3%A7elik-47012990/",
    photo: perihanCelik,
  },
  {
    name: "Sadık Köseoğlu",
    role: "Şirket Ortağım Melek Yatırımcı Ağı - Direktör",
    linkedin: "https://www.linkedin.com/in/sad%C4%B1k-k%C3%B6seo%C4%9Flu-874b4623/",
    photo: sadikKoseoglu,
  },
  {
    name: "Selim Ağca",
    role: "Paynion Kurucu ve Genel Müdür",
    linkedin: "https://www.linkedin.com/in/selim-agca/",
    photo: selimAgca,
  },
  {
    name: "Prof. Dr. Selim Yazıcı",
    role: "İstanbul Üniversitesi Öğretim Üyesi ve FinTech İstanbul Kurucu Ortağı",
    linkedin: "https://www.linkedin.com/in/selimyazici/",
    photo: selimYazici,
  },
  {
    name: "Selma Bahçıvanoğlu",
    role: "Simya VC, Yönetici Ortak",
    linkedin: "https://www.linkedin.com/in/selmabahcivanoglu/",
    photo: selmaBahcivanoglu,
  },
  {
    name: "Serhat Şener",
    role: "Fintechium, Yönetim Kurulu Üyesi ve Finansal Teknolojiler Uzmanı",
    linkedin: "https://www.linkedin.com/in/serhat-sener/",
    photo: serhatSener,
  },
  {
    name: "Sibel Soyak Esder",
    role: "Rezonans Girişim Servisleri",
    linkedin: "https://www.linkedin.com/in/sibel-soyak-esder/",
    photo: sibelSoyakEsder,
  },
  {
    name: "Tansel Kaya",
    role: "The Mindstone Blockchain Labs, Genel Müdür",
    linkedin: "https://www.linkedin.com/in/tanselkaya/",
    photo: tanselKaya,
  },
  {
    name: "Tarık Sönmez",
    role: "Proword, Educall & Edubook, Kurucu",
    linkedin: "https://www.linkedin.com/in/tarik-sonmez/",
    photo: tarikSonmez,
  },
  {
    name: "Timur Sırt",
    role: "Girişimcilik Danışmanı, Veri Madenciliği Uzmanı, Girişim ve Teknoloji Gazetecisi, Konuşmacı",
    linkedin: "https://www.linkedin.com/in/timur-sirt-a4b17637/",
    photo: timurSirt,
  },
  {
    name: "Tolga Bildirici",
    role: "Dijitalpark Teknokent Genel Müdür Yardımcısı",
    linkedin: "https://www.linkedin.com/in/tlgbldrc/",
    photo: tolgaBildirici,
  },
  {
    name: "Tunç Berkman",
    role: "TBS Investment & Management Ortak | Marka & Pazarlama Stratejisti",
    linkedin: "https://www.linkedin.com/in/tuncberkman/",
    photo: tuncBerkman,
  },
  {
    name: "Utku Gökkaya",
    role: "İTÜ Çekirdek, Danışman & Mentor",
    linkedin: "https://www.linkedin.com/in/utku-gokkaya-6b3851b/",
    photo: utkuGokkaya,
  },
  {
    name: "Ünal Aslan",
    role: "IşıkTEKMER Müdürü ve Innowider Kurucusu",
    linkedin: "https://www.linkedin.com/in/unal-aslan/",
    photo: unalAslan,
  },
  {
    name: "Yekta Pektaş",
    role: "Lecta, Kurucu",
    linkedin: "https://www.linkedin.com/in/yekta-pektas/",
    photo: yektaPektas,
  },
];

function WomanIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true" fill="currentColor">
      <path d="M64 16c-19 0-31 14-31 32 0 13 4 22 7 27l-4 12h56l-4-12c3-5 7-14 7-27 0-18-12-32-31-32z" />
      <circle cx="64" cy="53" r="17" className="fill-secondary" />
      <path d="M20 120c5-25 23-35 44-35s39 10 44 35H20z" />
    </svg>
  );
}

function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-3 flex flex-col hover:shadow-bronze transition-all duration-500 hover:-translate-y-1">
      <div className="aspect-square rounded-xl overflow-hidden bg-secondary">
        {mentor.photo ? (
          <img
            src={mentor.photo}
            alt={mentor.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-end justify-center text-bronze/40">
            <WomanIcon className="w-3/4 h-3/4" />
          </div>
        )}
      </div>
      <div className="px-2.5 pt-4 pb-2.5 flex flex-col flex-1">
        <h3 className="font-display text-lg text-charcoal font-semibold leading-snug">{mentor.name}</h3>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{mentor.role}</p>
        {mentor.linkedin && (
          <div className="mt-auto pt-4">
            <a
              href={mentor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${mentor.name} LinkedIn profili`}
              className="inline-flex w-9 h-9 rounded-full bg-[#0A66C2] text-white items-center justify-center hover:opacity-85 hover:scale-105 transition-all"
            >
              <Linkedin className="w-5 h-5" fill="currentColor" strokeWidth={0} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MentorsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-background">
      <Navbar />
      <div className="pt-16 md:pt-20">
        <Section
          id="mentors-list"
          eyebrow="Mentor Ağı"
          title={<>Mentorlarımız — yol gösteren <span className="text-bronze">deneyimli</span> bir ekip.</>}
          intro="Girişimcilerimize destek olan yatırımcılar, kurumsal yöneticiler ve farklı alanlardan uzmanların yer aldığı mentor ağımızla tanışın."
          filigree
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {mentors.map((m) => (
              <MentorCard key={m.name} mentor={m} />
            ))}
          </div>
        </Section>
      </div>
      <ContactFooter />
    </main>
  );
}
