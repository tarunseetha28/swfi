import React, { useState, useEffect, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker
} from "react-simple-maps";

import AlbaniaLogo from "../assets/country-logos/Albania.webp";
import AustriaLogo from "../assets/country-logos/Austria.webp";
import BelgiumLogo from "../assets/country-logos/Belgium.webp";
import DenmarkLogo from "../assets/country-logos/Denmark.webp";
import FinlandLogo from "../assets/country-logos/Finland.webp";
import FinlandLogo2 from "../assets/country-logos/Finland 2.webp";
import FranceLogo from "../assets/country-logos/France.webp";
import GermanyLogo from "../assets/country-logos/Germany.webp";
import GreeceLogo from "../assets/country-logos/Greece.webp";
import GreeceLogo2 from "../assets/country-logos/Greece 2.webp";
import IrelandLogo from "../assets/country-logos/Ireland.webp";
import ItalyLogo from "../assets/country-logos/Italy.webp";
import KosovoLogo from "../assets/country-logos/Kosovo.webp";
import LuxembourgLogo from "../assets/country-logos/Luxembourg.webp";
import MaltaLogo from "../assets/country-logos/Malta.webp";
import MaltaLogo2 from "../assets/country-logos/Malta 2.webp";
import MonacoLogo from "../assets/country-logos/Monaco.webp";
import NorwayLogo from "../assets/country-logos/Norway.webp";
import PolandLogo from "../assets/country-logos/Poland.webp";
import RussiaLogo from "../assets/country-logos/Russia.webp";
import RussiaLogo2 from "../assets/country-logos/Russia 2.webp";
import SlovaniaLogo from "../assets/country-logos/Slovania.webp";
import SpainLogo from "../assets/country-logos/Spain.webp";
import UKLogo from "../assets/country-logos/UK.webp";
import UKLogo2 from "../assets/country-logos/UK 2.webp";
import AlabamaLogo from "../assets/country-logos/Alabama.webp";
import AlaskaLogo from "../assets/country-logos/Alaska.webp";
import AlbertaLogo from "../assets/country-logos/Alberta.webp";
import AngolaLogo from "../assets/country-logos/Angola.webp";
import AustraliaLogo from "../assets/country-logos/Australia.webp";
import AzerbaijanLogo from "../assets/country-logos/Azerbaijan.webp";
import AzerbaijanLogo2 from "../assets/country-logos/Azerbaijan 2.webp";
import BahrainLogo from "../assets/country-logos/Bahrain.webp";
import BahrainLogo2 from "../assets/country-logos/Bahrain 2.webp";
import BeninLogo from "../assets/country-logos/Benin.webp";
import BhutanLogo from "../assets/country-logos/Bhutan +1.webp";
import BoliviaLogo from "../assets/country-logos/Bolivia.webp";
import BotswanaLogo from "../assets/country-logos/Botswana.webp";
import BrazilLogo from "../assets/country-logos/Brazil.webp";
import BrazilLogo2 from "../assets/country-logos/Brazil (2).webp";
import BrazilLogo3 from "../assets/country-logos/Brazil (3).webp";
import BruneiLogo from "../assets/country-logos/Brunei.webp";
import CaboVerdeLogo from "../assets/country-logos/Cabo Verde (Cape Verde).webp";
import ChileLogo from "../assets/country-logos/Chile.webp";
import ChileLogo2 from "../assets/country-logos/Chile 2.webp";
import ChinaLogo from "../assets/country-logos/China.webp";
import ChinaLogo2 from "../assets/country-logos/China 2.webp";
import ChinaLogo3 from "../assets/country-logos/China 3.webp";
import ChinaLogo4 from "../assets/country-logos/China 4.webp";
import ColoradoLogo from "../assets/country-logos/Colorado.webp";
import EgyptLogo from "../assets/country-logos/Egypt.webp";
import EthiopiaLogo from "../assets/country-logos/Ethiopia.webp";
import GabonLogo from "../assets/country-logos/Gabon.webp";
import GhanaLogo from "../assets/country-logos/Ghana.webp";
import HawaiiLogo from "../assets/country-logos/Hawaii.webp";
import HongKongLogo1 from "../assets/country-logos/Hong Kong 1.webp";
import HongKongLogo2 from "../assets/country-logos/Hong Kong 2.webp";
import HongKongLogo3 from "../assets/country-logos/Hong Kong 3.webp";
import IdahoLogo from "../assets/country-logos/Idaho.webp";
import IndiaLogo from "../assets/country-logos/India.webp";
import IndonesiaLogo from "../assets/country-logos/Indonesia.webp";
import IndonesiaLogo2 from "../assets/country-logos/Indonesia 2.webp";
import IranLogo from "../assets/country-logos/Iran.webp";
import IsraelLogo from "../assets/country-logos/Israel.webp";
import JapanLogo from "../assets/country-logos/Japan.webp";
import KahnawakeLogo from "../assets/country-logos/Kahnawake.webp";
import KazakhstanLogo from "../assets/country-logos/Kazakhstan.webp";
import KazakhstanLogo2 from "../assets/country-logos/Kazakhstan (2).webp";
import KiribatiLogo from "../assets/country-logos/Kiribati.webp";
import KuwaitLogo from "../assets/country-logos/Kuwait.webp";
import LibyaLogo from "../assets/country-logos/Libya.webp";
import LittleRedRiverLogo from "../assets/country-logos/Little Red River Cree Nation.webp";
import LouisianaLogo from "../assets/country-logos/Louisiana.webp";
import MalaysiaLogo from "../assets/country-logos/Malaysia.webp";
import MalaysiaLogo2 from "../assets/country-logos/Malaysia 2.webp";
import MexicoLogo from "../assets/country-logos/Mexico.webp";
import MongoliaLogo from "../assets/country-logos/Mongolia.webp";
import MoroccoLogo from "../assets/country-logos/Morocco.webp";
import MauritiusLogo from "../assets/country-logos/Mouritius.webp";
import MozambiqueLogo from "../assets/country-logos/Mozambique.webp";
import NamibiaLogo from "../assets/country-logos/Namibia.webp";
import NewMexicoLogo from "../assets/country-logos/New Mexico.webp";
import NewSouthWalesLogo from "../assets/country-logos/New South Wales.webp";
import NewZealandLogo from "../assets/country-logos/New Zealand.webp";
import NigeriaLogo from "../assets/country-logos/Nigeria.webp";
import NorthDakotaLogo from "../assets/country-logos/North Dakota.webp";
import NorthwestTerritoriesLogo from "../assets/country-logos/Northwest terrirories.webp";
import OmanLogo from "../assets/country-logos/Oman.webp";
import OntarioLogo from "../assets/country-logos/Ontario.webp";
import PalestineLogo from "../assets/country-logos/Palestine.webp";
import PanamaLogo from "../assets/country-logos/Panama.webp";
import PapuaNewGuineaLogo from "../assets/country-logos/Papa New Guinea.webp";
import PhilippinesLogo from "../assets/country-logos/Philippines.webp";
import QatarLogo from "../assets/country-logos/Qatar.webp";
import RepublicOfNauruLogo from "../assets/country-logos/Republic of Nauru.webp";
import RwandaLogo from "../assets/country-logos/Rwanda.webp";
import SaudiArabiaLogo from "../assets/country-logos/Saudi Arabia.webp";
import SenegalLogo from "../assets/country-logos/Senegal.webp";
import SingaporeLogo from "../assets/country-logos/Singapore.webp";
import SingaporeLogo2 from "../assets/country-logos/Singapore (2).webp";
import SouthAfricaLogo from "../assets/country-logos/South Africa.webp";
import SouthKoreaLogo from "../assets/country-logos/South Korea.webp";
import TaiwanLogo from "../assets/country-logos/Taiwan.webp";
import TexasLogo from "../assets/country-logos/Texas.webp";
import TexasLogo2 from "../assets/country-logos/Texas (2).webp";
import TimorLesteLogo from "../assets/country-logos/Timor-Leste.webp";
import TrinidadTobagoLogo from "../assets/country-logos/Trinidad & Tobago.webp";
import TurkeyLogo from "../assets/country-logos/Turkey removebg.webp";
import TuvaluLogo from "../assets/country-logos/Tuvalu.webp";
import UAELogo from "../assets/country-logos/UAE.webp";
import UAELogo2 from "../assets/country-logos/UAE 2.webp";
import UAELogo3 from "../assets/country-logos/UAE 3.webp";
import UAELogo4 from "../assets/country-logos/UAE 4.webp";
import UAELogo5 from "../assets/country-logos/UAE 5.webp";
import UAELogo6 from "../assets/country-logos/UAE 6.webp";
import UzbekistanLogo from "../assets/country-logos/Uzbekistan.webp";
import VietnamLogo from "../assets/country-logos/Vietnam.webp";
import WisconsinLogo from "../assets/country-logos/Wisconsin.webp";
import WyomingLogo from "../assets/country-logos/Wyoming.webp";
import OklahomaLogo from "../assets/country-logos/Oklahoma.webp";

const TEXAS_COORDS = [-99.9018, 31.9686];
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const TEXAS_GEOJSON = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-106.6, 31.9], [-106.5, 31.8], [-103.0, 32.0], [-103.0, 36.5],
      [-100.0, 36.5], [-100.0, 34.6], [-94.6, 33.6], [-94.0, 33.0],
      [-93.5, 31.8], [-93.8, 29.8], [-94.8, 29.3], [-97.4, 27.4],
      [-97.1, 25.8], [-98.2, 26.0], [-100.0, 26.5], [-104.5, 30.5],
      [-106.6, 31.9]
    ]]
  },
  properties: { name: "Texas" }
};

const nameToIso = {
  "Albania": "al", "Austria": "at", "Belgium": "be", "Denmark": "dk", "Finland": "fi",
  "France": "fr", "Germany": "de", "Greece": "gr", "Ireland": "ie", "Italy": "it",
  "Kosovo": "xk", "Luxembourg": "lu", "Malta": "mt", "Monaco": "mc", "Norway": "no",
  "Poland": "pl", "Russia": "ru", "Slovania": "si", "Spain": "es", "United Kingdom": "gb",
  "Turkey": "tr", "Azerbaijan": "az", "Bahrain": "bh", "Bhutan": "bt", "Brunei": "bn",
  "China": "cn", "Hong Kong": "hk", "India": "in", "Indonesia": "id", "Israel": "il",
  "Japan": "jp", "Kazakhstan": "kz", "Kuwait": "kw", "Malaysia": "my", "Mongolia": "mn",
  "Oman": "om", "Palestine": "ps", "Philippines": "ph", "Qatar": "qa", "Saudi Arabia": "sa",
  "Singapore": "sg", "South Korea": "kr", "Taiwan": "tw", "UAE": "ae", "Uzbekistan": "uz",
  "Vietnam": "vn", "Angola": "ao", "Benin": "bj", "Botswana": "bw", "Egypt": "eg",
  "Ethiopia": "et", "Gabon": "ga", "Ghana": "gh", "Libya": "ly", "Morocco": "ma",
  "Mauritius": "mu", "Mozambique": "mz", "Namibia": "na", "Nigeria": "ng", "Rwanda": "rw",
  "Senegal": "sn", "South Africa": "za", "Bolivia": "bo", "Brazil": "br", "Chile": "cl",
  "Mexico": "mx", "Panama": "pa", "Trinidad & Tobago": "tt", "Australia": "au",
  "Kiribati": "ki", "New Zealand": "nz", "Papua New Guinea": "pg", "Republic of Nauru": "nr",
  "Timor-Leste": "tl", "Tuvalu": "tv", "Cabo Verde": "cv", "United States": "us", "Texas": "us",
  "New South Wales": "au", "Alberta": "ca", "Ontario": "ca", "Northwest Territories": "ca",
  "Kahnawake": "ca", "Little Red River Cree Nation": "ca", "Alabama": "us", "Alaska": "us",
  "Colorado": "us", "Hawaii": "us", "Idaho": "us", "Louisiana": "us", "New Mexico": "us",
  "North Dakota": "us", "Oklahoma": "us", "Wisconsin": "us", "Wyoming": "us"
};

const COUNTRIES = [
  { name: "Alabama", lat: 32.806671, lng: -86.79113, logos: [AlabamaLogo] },
  { name: "Alaska", lat: 61.370716, lng: -152.404419, logos: [AlaskaLogo] },
  { name: "Colorado", lat: 39.059811, lng: -105.311104, logos: [ColoradoLogo] },
  { name: "Hawaii", lat: 21.094318, lng: -157.498337, logos: [HawaiiLogo] },
  { name: "Idaho", lat: 44.240459, lng: -114.478828, logos: [IdahoLogo] },
  { name: "Louisiana", lat: 30.984297, lng: -91.962332, logos: [LouisianaLogo] },
  { name: "New Mexico", lat: 34.840515, lng: -106.248482, logos: [NewMexicoLogo] },
  { name: "North Dakota", lat: 47.528912, lng: -99.784012, logos: [NorthDakotaLogo] },
  { name: "Oklahoma", lat: 35.565342, lng: -97.928917, logos: [OklahomaLogo] },
  { name: "Wisconsin", lat: 44.268543, lng: -89.616508, logos: [WisconsinLogo] },
  { name: "Wyoming", lat: 42.755966, lng: -107.30249, logos: [WyomingLogo] },
  { name: "Texas", lat: 31.9686, lng: -99.9018, logos: [TexasLogo, TexasLogo2] },
  { name: "Alberta", lat: 53.9332706, lng: -116.5765035, logos: [AlbertaLogo] },
  { name: "Ontario", lat: 51.2538, lng: -85.3232, logos: [OntarioLogo] },
  { name: "New South Wales", lat: -31.253218, lng: 146.921099, logos: [NewSouthWalesLogo] },
  { name: "Northwest Territories", lat: 64.8255, lng: -124.8457, logos: [NorthwestTerritoriesLogo] },
  { name: "Kahnawake", lat: 45.4167, lng: -73.6833, logos: [KahnawakeLogo] },
  { name: "Little Red River Cree Nation", lat: 56.5, lng: -115.0, logos: [LittleRedRiverLogo] },
  { name: "Albania", lat: 41.1533, lng: 20.1683, logos: [AlbaniaLogo] },
  { name: "Austria", lat: 47.5162, lng: 14.5501, logos: [AustriaLogo] },
  { name: "Belgium", lat: 50.5039, lng: 4.4699, logos: [BelgiumLogo] },
  { name: "Denmark", lat: 56.2639, lng: 9.5018, logos: [DenmarkLogo] },
  { name: "Finland", lat: 61.9241, lng: 25.7482, logos: [FinlandLogo, FinlandLogo2] },
  { name: "France", lat: 46.2276, lng: 2.2137, logos: [FranceLogo] },
  { name: "Germany", lat: 51.1657, lng: 10.4515, logos: [GermanyLogo] },
  { name: "Greece", lat: 39.0742, lng: 21.8243, logos: [GreeceLogo, GreeceLogo2] },
  { name: "Ireland", lat: 53.1424, lng: -7.6921, logos: [IrelandLogo] },
  { name: "Italy", lat: 41.8719, lng: 12.5674, logos: [ItalyLogo] },
  { name: "Kosovo", lat: 42.6026, lng: 20.902, logos: [KosovoLogo] },
  { name: "Luxembourg", lat: 49.8153, lng: 6.1296, logos: [LuxembourgLogo] },
  { name: "Malta", lat: 35.9375, lng: 14.3754, logos: [MaltaLogo, MaltaLogo2] },
  { name: "Monaco", lat: 43.7384, lng: 7.4246, logos: [MonacoLogo] },
  { name: "Norway", lat: 60.472, lng: 8.4689, logos: [NorwayLogo] },
  { name: "Poland", lat: 51.9194, lng: 19.1451, logos: [PolandLogo] },
  { name: "Slovania", lat: 46.1512, lng: 14.9955, logos: [SlovaniaLogo] },
  { name: "Spain", lat: 40.4637, lng: -3.7492, logos: [SpainLogo] },
  { name: "United Kingdom", lat: 55.3781, lng: -3.436, logos: [UKLogo, UKLogo2] },
  { name: "Turkey", lat: 38.9637, lng: 35.2433, logos: [TurkeyLogo] },
  { name: "Azerbaijan", lat: 40.1431, lng: 47.5769, logos: [AzerbaijanLogo, AzerbaijanLogo2] },
  { name: "Bahrain", lat: 26.0667, lng: 50.5577, logos: [BahrainLogo, BahrainLogo2] },
  { name: "Bhutan", lat: 27.5142, lng: 90.4336, logos: [BhutanLogo] },
  { name: "Brunei", lat: 4.5353, lng: 114.7277, logos: [BruneiLogo] },
  { name: "China", lat: 35.8617, lng: 104.1954, logos: [ChinaLogo, ChinaLogo2, ChinaLogo3, ChinaLogo4] },
  { name: "Hong Kong", lat: 22.3193, lng: 114.1694, logos: [HongKongLogo1, HongKongLogo2, HongKongLogo3] },
  { name: "India", lat: 20.5937, lng: 78.9629, logos: [IndiaLogo] },
  { name: "Indonesia", lat: -0.7893, lng: 113.9213, logos: [IndonesiaLogo, IndonesiaLogo2] },
  { name: "Israel", lat: 31.0461, lng: 34.8516, logos: [IsraelLogo] },
  { name: "Japan", lat: 36.2048, lng: 138.2529, logos: [JapanLogo] },
  { name: "Kazakhstan", lat: 48.0196, lng: 66.9237, logos: [KazakhstanLogo, KazakhstanLogo2] },
  { name: "Kuwait", lat: 29.3117, lng: 47.4818, logos: [KuwaitLogo] },
  { name: "Malaysia", lat: 4.2105, lng: 101.9758, logos: [MalaysiaLogo, MalaysiaLogo2] },
  { name: "Mongolia", lat: 46.8625, lng: 103.8467, logos: [MongoliaLogo] },
  { name: "Oman", lat: 21.5126, lng: 55.9233, logos: [OmanLogo] },
  { name: "Palestine", lat: 31.9522, lng: 35.2332, logos: [PalestineLogo] },
  { name: "Philippines", lat: 12.8797, lng: 121.774, logos: [PhilippinesLogo] },
  { name: "Qatar", lat: 25.3548, lng: 51.1839, logos: [QatarLogo] },
  { name: "Saudi Arabia", lat: 23.8859, lng: 45.0792, logos: [SaudiArabiaLogo] },
  { name: "Singapore", lat: 1.3521, lng: 103.8198, logos: [SingaporeLogo, SingaporeLogo2] },
  { name: "South Korea", lat: 35.9078, lng: 127.7669, logos: [SouthKoreaLogo] },
  { name: "Taiwan", lat: 23.6978, lng: 120.9605, logos: [TaiwanLogo] },
  { name: "UAE", lat: 23.4241, lng: 53.8478, logos: [UAELogo, UAELogo2, UAELogo3, UAELogo4, UAELogo5, UAELogo6] },
  { name: "Uzbekistan", lat: 41.3775, lng: 64.5853, logos: [UzbekistanLogo] },
  { name: "Vietnam", lat: 14.0583, lng: 108.2772, logos: [VietnamLogo] },
  { name: "Angola", lat: -11.2027, lng: 17.8739, logos: [AngolaLogo] },
  { name: "Benin", lat: 9.3077, lng: 2.3158, logos: [BeninLogo] },
  { name: "Botswana", lat: -22.3285, lng: 24.6849, logos: [BotswanaLogo] },
  { name: "Egypt", lat: 26.8206, lng: 30.8025, logos: [EgyptLogo] },
  { name: "Ethiopia", lat: 9.145, lng: 38.7667, logos: [EthiopiaLogo] },
  { name: "Gabon", lat: -0.8037, lng: 11.6094, logos: [GabonLogo] },
  { name: "Ghana", lat: 7.9465, lng: -1.0232, logos: [GhanaLogo] },
  { name: "Libya", lat: 26.3351, lng: 17.2283, logos: [LibyaLogo] },
  { name: "Morocco", lat: 31.7917, lng: -7.0926, logos: [MoroccoLogo] },
  { name: "Mauritius", lat: -20.3484, lng: 57.5522, logos: [MauritiusLogo] },
  { name: "Mozambique", lat: -18.6657, lng: 35.5296, logos: [MozambiqueLogo] },
  { name: "Namibia", lat: -22.9576, lng: 18.4904, logos: [NamibiaLogo] },
  { name: "Nigeria", lat: 9.082, lng: 8.6753, logos: [NigeriaLogo] },
  { name: "Rwanda", lat: -1.9441, lng: 29.8739, logos: [RwandaLogo] },
  { name: "Senegal", lat: 14.4974, lng: -14.4524, logos: [SenegalLogo] },
  { name: "South Africa", lat: -30.5595, lng: 22.9375, logos: [SouthAfricaLogo] },
  { name: "Bolivia", lat: -16.2902, lng: -63.5887, logos: [BoliviaLogo] },
  { name: "Brazil", lat: -14.235, lng: -51.9253, logos: [BrazilLogo, BrazilLogo2, BrazilLogo3] },
  { name: "Chile", lat: -35.6751, lng: -71.543, logos: [ChileLogo, ChileLogo2] },
  { name: "Mexico", lat: 23.6345, lng: -102.5528, logos: [MexicoLogo] },
  { name: "Panama", lat: 8.538, lng: -80.7821, logos: [PanamaLogo] },
  { name: "Trinidad & Tobago", lat: 10.6918, lng: -61.2225, logos: [TrinidadTobagoLogo] },
  { name: "Australia", lat: -25.2744, lng: 133.7751, logos: [AustraliaLogo] },
  { name: "Kiribati", lat: -3.3704, lng: -168.734, logos: [KiribatiLogo] },
  { name: "New Zealand", lat: -40.9006, lng: 174.886, logos: [NewZealandLogo] },
  { name: "Papua New Guinea", lat: -6.315, lng: 143.9555, logos: [PapuaNewGuineaLogo] },
  { name: "Republic of Nauru", lat: -0.5228, lng: 166.9315, logos: [RepublicOfNauruLogo] },
  { name: "Timor-Leste", lat: -8.8742, lng: 125.7275, logos: [TimorLesteLogo] },
  { name: "Tuvalu", lat: -7.1095, lng: 177.6493, logos: [TuvaluLogo] },
  { name: "Cabo Verde", lat: 16.5388, lng: -24.0132, logos: [CaboVerdeLogo] },
];

const Map2D = () => {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const uniqueIsos = useMemo(() => {
    const isos = new Set();
    COUNTRIES.forEach(c => {
      const iso = nameToIso[c.name];
      if (iso) isos.add(iso);
    });
    return Array.from(isos);
  }, []);

  useEffect(() => {
    uniqueIsos.forEach((iso) => {
      const img = new Image();
      img.src = `https://flagcdn.com/${iso}.svg`;
    });
  }, [uniqueIsos]);

  const countryMap = useMemo(() => {
    const map = {};
    COUNTRIES.forEach(c => {
      map[c.name] = c;
    });
    return map;
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeCountry = hovered || selected;

  return (
    <div style={{
      width: "100%",
      marginTop: "50px",
      height: isMobile ? "50vh" : "90vh",
      background: "transparent",
      position: "relative",
      overflow: isMobile ? "visible" : "hidden",
    }}>
      <ComposableMap
        projection="geoEquirectangular"
        projectionConfig={{ scale: 127, center: [0, 0] }}
        style={{ width: "100%", height: "100%" }}
        viewBox="0 0 800 600"
      >
        <defs>
          <pattern
            id="flag-us"
            patternUnits="objectBoundingBox"
            width="1"
            height="1"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <image
              href="https://flagcdn.com/us.svg"
              width="100"
              height="100"
              preserveAspectRatio="none"
            />
          </pattern>

          <pattern id="flag-texas" x="0" y="0" width="1" height="1" viewBox="0 0 100 100" preserveAspectRatio="none">
            <image href={TexasLogo} width="100" height="100" preserveAspectRatio="none" />
          </pattern>

          {uniqueIsos.map((iso) => (
            <pattern
              key={iso}
              id={`flag-${iso}`}
              x="0"
              y="0"
              width="1"
              height="1"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <image
                href={`https://flagcdn.com/${iso}.svg`}
                width="100"
                height="100"
                preserveAspectRatio="none"
              />
            </pattern>
          ))}

          <pattern id="land-texture" patternUnits="userSpaceOnUse" width="800" height="600">
            <image
              href="https://upload.wikimedia.org/wikipedia/commons/5/56/Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg"
              x="0" y="100" width="800" height="400" preserveAspectRatio="none"
            />
          </pattern>
        </defs>

        <Geographies geography={geoUrl}>
          {({ geographies, projection }) => (
            <>
              {geographies.map((geo) => {
                let name = geo.properties.name === "United States of America" ? "United States" : geo.properties.name;
                const isUSA = name === "United States" || geo.id === "840";

                const countryData = countryMap[name];
                const hasData = !!countryData || (isUSA && name === "United States");
                const iso = nameToIso[name];
                const flagId = iso ? `flag-${iso}` : null;

                const isUSStateHovered = hovered && nameToIso[hovered.name] === "us";

                const isHighlighted =
                  (hovered && hovered.name === name) ||
                  (selected && selected.name === name) ||
                  (isUSA && isUSStateHovered);

                const defaultFill = (isHighlighted && hasData && flagId)
                  ? `url(#${flagId})`
                  : (isUSA ? "url(#flag-us)" : "url(#land-texture)");

                const defaultStroke = isHighlighted ? "#fff" : "rgba(255,255,255,0.2)";
                const defaultStrokeWidth = isHighlighted ? 1 : 0.5;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => {
                      if (countryData) setHovered(countryData);
                      else if (isUSA) {
                        const usaData = COUNTRIES.find(c => c.name === "United States");
                        if (usaData) setHovered(usaData);
                      }
                    }}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => {
                      let data = countryData;
                      if (!data && isUSA) data = COUNTRIES.find(c => c.name === "United States");
                      if (data) setSelected(selected?.name === data.name ? null : data);
                    }}
                    style={{
                      default: {
                        fill: defaultFill,
                        stroke: defaultStroke,
                        strokeWidth: defaultStrokeWidth,
                        outline: "none",
                       
                      },
                      hover: {
                        fill: (hasData && flagId) ? `url(#${flagId})` : "url(#land-texture)",
                        stroke: "#fff",
                        strokeWidth: 1,
                        outline: "none",
                        cursor: "pointer",
                      },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              })}
              {activeCountry && activeCountry.name !== "Texas" && activeCountry.lat && (() => {
                const start = projection(TEXAS_COORDS);
                const end = projection([activeCountry.lng, activeCountry.lat]);
                if (start && end) {
                  return <line x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} stroke="#fff" strokeWidth={2} strokeDasharray="4 4" style={{ pointerEvents: "none" }} />;
                }
              })()}
            </>
          )}
        </Geographies>

        <Geography
          geography={TEXAS_GEOJSON}
          style={{
            default: { fill: "url(#flag-texas)", stroke: "#fff", strokeWidth: 0.8, outline: "none", filter: "drop-shadow(4px 4px 8px rgba(0,0,0,0.9))" },
            hover: { fill: "url(#flag-texas)", stroke: "#fff", strokeWidth: 1.5, outline: "none", cursor: "pointer" }
          }}
        />

        {COUNTRIES.map((c, i) => (
          <Marker
            key={i}
            coordinates={[c.lng, c.lat]}
            onMouseEnter={() => setHovered(c)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setSelected(selected?.name === c.name ? null : c)}
          >
            <circle r={c.name === "Texas" ? 5 : 3.5} fill={c.name === "Texas" ? "#af0200" : "#FFFFFF"} stroke="#000" strokeWidth={0.5} style={{ cursor: "pointer" }} />
            {c.name === "Texas" && <text textAnchor="middle" y={-10} style={{ fontFamily: "sans-serif", fill: "#FFF", fontSize: "10px", fontWeight: "bold", textShadow: "0px 0px 3px #000" }}>TEXAS</text>}
          </Marker>
        ))}
      </ComposableMap>

      {hovered && (
        <div style={{ position: "absolute", top: isMobile ? "-20px" : "20px", left: "50%", transform: "translateX(-50%)", width: isMobile ? "50%" : "auto", background: "rgba(255, 255, 255, 0.92)", padding: "14px 18px", borderRadius: "16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", pointerEvents: "none", zIndex: 100 }}>
          <span style={{ color: "#000", fontSize: isMobile ? 14 : 16, fontWeight: 700 }}>{hovered.name}</span>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            {(hovered.logos || []).map((logo, idx) => <img key={idx} src={logo} alt="logo" style={{ width: isMobile ? 55 : 80, height: isMobile ? 55 : 80, objectFit: "contain" }} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default Map2D;