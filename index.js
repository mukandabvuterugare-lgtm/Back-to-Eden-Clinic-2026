import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, HeartPulse, Apple, Stethoscope, Calendar, ShieldCheck, Whatsapp } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function BackToEdenClinic() {
  const [chatOpen, setChatOpen] = useState(false);
  const MAX_FREE_CONSULTS = 3;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <section className="bg-gradient-to-r from-green-600 to-emerald-500 text-white py-20 px-6 text-center">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
          Back to Eden Clinic
        </motion.h1>
        <p className="max-w-2xl mx-auto text-lg mb-6">
          Free online consultations for chronic conditions, pregnancy, reproductive health, and nutrition-based solutions.
        </p>
        <Button className="rounded-2xl bg-white text-green-700 font-semibold">
          Book Online Consultation
        </Button>
      </section>
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <HeartPulse className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Medical Consultations</h3>
            <p>Online guidance for diabetes, hypertension, pregnancy, sexual health, and cancer awareness.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Apple className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nutritional Consultancy</h3>
            <p>Personalized nutrition therapy and food-as-medicine solutions.</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Stethoscope className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nutrition-Based Solutions</h3>
            <p>Support for chronic conditions, pregnancy, and reproductive health through nutrition.</p>
          </CardContent>
        </Card>
      </section>
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Book an Online Consultation</h2>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-6 space-y-4">
              <Input placeholder="Full Name" />
              <Input placeholder="Email Address" />
              <Input placeholder="Phone / WhatsApp Number" />
              <Textarea placeholder="Briefly describe your health or nutrition concern" />
              <Button className="w-full rounded-2xl bg-green-600 text-white">
                <Calendar className="mr-2" /> Submit Request
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
      <section className="py-12 px-6 text-center">
        <ShieldCheck className="w-10 h-10 text-green-600 mx-auto mb-3" />
        <p className="max-w-xl mx-auto text-gray-600 text-sm">
          This information is for educational purposes and does not replace professional medical diagnosis or treatment. All patient data is handled confidentially.
        </p>
      </section>
      <div className="fixed bottom-24 right-6">
        <a href="https://wa.me/YOUR_WHATSAPP_NUMBER" target="_blank" rel="noreferrer">
          <Button className="rounded-full shadow-lg p-4 bg-green-500 text-white">
            <Whatsapp />
          </Button>
        </a>
      </div>
      <div className="fixed bottom-6 right-6">
        <Button onClick={() => setChatOpen(!chatOpen)} className="rounded-full shadow-lg p-4 bg-green-600 text-white">
          <MessageCircle />
        </Button>
      </div>
      {chatOpen && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-green-600 text-white p-4 font-semibold">AI Health Assistant</div>
          <div className="p-4 text-sm text-gray-600">
            Hello 👋 I can help with medical & nutrition questions, online bookings, and general clinic information. Free consultations are limited to 3 per person, then you will be offered paid consultations.
          </div>
          <div className="p-3">
            <Input placeholder="Type your question..." />
          </div>
        </div>
      )}
      <footer className="bg-gray-900 text-gray-300 py-8 px-6 text-center">
        <p>© 2026 Back to Eden Clinic. All rights reserved.</p>
      </footer>
    </div>
  );
}
