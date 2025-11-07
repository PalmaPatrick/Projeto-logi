import { Product } from "@/components/ProductCard";
import mousePro from "@/assets/mouse-pro.jpg";
import keyboardPro from "@/assets/keyboard-pro.jpg";
import headsetPro from "@/assets/headset-pro.jpg";
import mouseWireless from "@/assets/mouse-wireless.jpg";
import keyboardTkl from "@/assets/keyboard-tkl.jpg";
import headsetWireless from "@/assets/headset-wireless.jpg";

export const products: Product[] = [
  {
    id: 1,
    name: "Logitech G Pro X Superlight",
    price: "899,00",
    image: mousePro,
    category: "Mouse Gamer",
    description: "Mouse gamer sem fio ultra-leve com sensor HERO 25K, perfeito para jogadores profissionais que buscam precisão máxima.",
    specs: [
      "Sensor HERO 25K com até 25.600 DPI",
      "Peso: menos de 63g",
      "Bateria de até 70 horas",
      "5 botões programáveis",
      "Tecnologia LIGHTSPEED sem fio"
    ]
  },
  {
    id: 2,
    name: "Logitech G915 TKL",
    price: "1.299,00",
    image: keyboardTkl,
    category: "Teclado Gamer",
    description: "Teclado mecânico sem fio compacto com switches GL de baixo perfil e iluminação RGB LIGHTSYNC por tecla.",
    specs: [
      "Switches mecânicos GL de baixo perfil",
      "Iluminação RGB LIGHTSYNC",
      "Design tenkeyless compacto",
      "Bateria de até 40 horas",
      "Conexão LIGHTSPEED e Bluetooth"
    ]
  },
  {
    id: 3,
    name: "Logitech G Pro X Wireless",
    price: "1.499,00",
    image: headsetWireless,
    category: "Headset Gamer",
    description: "Headset gamer sem fio premium com tecnologia Blue VO!CE para comunicação cristalina em jogos profissionais.",
    specs: [
      "Drivers PRO-G 50mm",
      "Tecnologia Blue VO!CE",
      "DTS Headphone:X 2.0",
      "Bateria de até 20 horas",
      "Microfone destacável"
    ]
  },
  {
    id: 4,
    name: "Logitech G502 HERO",
    price: "449,00",
    image: mouseWireless,
    category: "Mouse Gamer",
    description: "Mouse gamer com sensor HERO 25K, 11 botões programáveis e sistema de ajuste de peso personalizável.",
    specs: [
      "Sensor HERO 25K",
      "11 botões programáveis",
      "Sistema de peso ajustável",
      "Iluminação RGB LIGHTSYNC",
      "Até 25.600 DPI"
    ]
  },
  {
    id: 5,
    name: "Logitech G Pro Mechanical",
    price: "799,00",
    image: keyboardPro,
    category: "Teclado Gamer",
    description: "Teclado mecânico completo projetado para esports, com switches GX Blue e iluminação RGB personalizável.",
    specs: [
      "Switches mecânicos GX Blue",
      "Layout Full Size",
      "Iluminação RGB por tecla",
      "Cabo USB-C destacável",
      "Design durável para competições"
    ]
  },
  {
    id: 6,
    name: "Logitech G733 LIGHTSPEED",
    price: "999,00",
    image: headsetPro,
    category: "Headset Gamer",
    description: "Headset gamer sem fio colorido com áudio surround e design leve e confortável para longas sessões.",
    specs: [
      "Som surround DTS Headphone:X 2.0",
      "Peso: apenas 278g",
      "Bateria de até 29 horas",
      "Microfone Blue VO!CE",
      "Suspensão ajustável"
    ]
  }
];
