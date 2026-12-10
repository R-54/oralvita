import ChatWidget from "./components/ChatWidget/ChatWidget";
import Footer from "./components/Footer/Footer";
import NavBar from "./components/NavBar/NavBar";
import ContactSection from "./features/contact/ContactSection";
import DoctorsSection from "./features/doctors/DoctorsSection";
import FirstStepsSection from "./features/firstSteps/FirstStepsSection";
import NutritionSection from "./features/nutrition/NutritionSection";
import OdontologySection from "./features/odontology/OdontologySection";
import WelcomeSection from "./features/welcome/WelcomeSection";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <WelcomeSection />
        <FirstStepsSection />
        <OdontologySection />
        <NutritionSection />
        <DoctorsSection />
        <ContactSection />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

export default App;
