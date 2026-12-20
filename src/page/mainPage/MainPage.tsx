import { useEffect, useRef, useState } from "react";

//import { DoctorInfoPage } from "../../components/doctor-info/page";
import { EquipmentInfo } from "../../components/equipment-info/page";
import { Footer } from "../../components/footer/Footer";
import { Header } from "../../components/common/headers/Header";
import { HospitalPicturePage } from "../../components/hospital-picture/page";
import { IntroducePage } from "../../components/introduce/page";
import { MainPageComponent } from "../../components/main/page";
import { PromisePage } from "../../components/promise/page";
import { NonCoveredPage } from "../../components/non-covered/page";
import { RouteToComePage } from "../../components/route-to-come/page";
import { PartsSection } from "../../components/parts/PartsSection";
import styles from "./mainpage.module.scss";
import { setSeo } from "../../lib/seo";
import { FAQ } from "../../data/faq";
import { Faq } from "../../components/common/faq/Faq";
import { RecentColumns } from "../../components/column/ColumnPages";

function MainPage() {
  const introduceRef = useRef<HTMLDivElement>(null);
  const doctorRef = useRef<HTMLDivElement>(null);
  const equipmentRef = useRef<HTMLDivElement>(null);
  const hospitalRef = useRef<HTMLDivElement>(null);
  const nonCoveredRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);

  const [activeSection, setActiveSection] = useState<string>("introduce");

  // 진료 페이지에서 메인으로 돌아왔을 때 제목·설명을 메인 것으로 되돌림
  useEffect(() => {
    setSeo();
  }, []);

  const sectionRefs = {
    introduce: introduceRef,
    doctor: doctorRef,
    equipment: equipmentRef,
    hospital: hospitalRef,
    noncovered: nonCoveredRef,
    route: routeRef,
  };

  useEffect(() => {
    const handleScroll = () => {
      const HEADER_HEIGHT =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-height",
          ),
        ) * 16 || 72;
      const scrollPosition = window.scrollY + HEADER_HEIGHT;

      const sections = Object.entries(sectionRefs);

      for (const [key, ref] of sections) {
        if (
          ref.current &&
          ref.current.offsetTop <= scrollPosition &&
          ref.current.offsetTop + ref.current.offsetHeight > scrollPosition
        ) {
          setActiveSection(key);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 다른 페이지에서 '병원안내' 하위 메뉴를 눌러 들어온 경우 해당 섹션으로 이동
  useEffect(() => {
    let key: string | null = null;
    try {
      key = sessionStorage.getItem("scrollTo");
      sessionStorage.removeItem("scrollTo");
    } catch {
      /* ignore */
    }
    if (!key) return;
    const t = window.setTimeout(() => {
      const ref = sectionRefs[key as keyof typeof sectionRefs];
      if (ref) handleScroll(ref);
    }, 400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScroll = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const HEADER_HEIGHT =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-height",
          ),
        ) * 16 || 72;
      const offset = ref.current.offsetTop - HEADER_HEIGHT;
      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles.container}>
      <Header
        sectionRefs={sectionRefs}
        activeSection={activeSection}
        handleScroll={handleScroll}
      />
      <MainPageComponent />
      <PartsSection />
      <IntroducePage ref={introduceRef} />
      <PromisePage />
      {/*<DoctorInfoPage ref={doctorRef} />*/}

      <EquipmentInfo ref={equipmentRef} />
      <HospitalPicturePage ref={hospitalRef} />
      <RouteToComePage ref={routeRef} />
      <NonCoveredPage ref={nonCoveredRef} />
      <Faq items={FAQ["/"]} wide />
      <RecentColumns />
      <Footer />
    </div>
  );
}

export default MainPage;
