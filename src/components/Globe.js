import React, {
  useRef,
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";
import Globe from "react-globe.gl";
import countriesGeoJson from "../data/countries.geojson";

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

// New countries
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

import * as THREE from "three";

const USA_BORDER_COORDS = [
  // Coordinates for the USA boundary (simplified example)
  { lat: 49.384358, lng: -125.0 }, // Northwest corner
  { lat: 49.384358, lng: -66.93457 }, // Northeast corner
  { lat: 24.396308, lng: -66.93457 }, // Southeast corner
  { lat: 24.396308, lng: -125.0 }, // Southwest corner
  { lat: 49.384358, lng: -125.0 }, // Back to the Northwest corner
];

const TEXAS = { lat: 31.9686, lng: -99.9018 };
const TEXAS_SVG = `
<svg width="35" height="35" viewBox="0 0 115 101" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M55.2388 36.4499C55.1288 35.8599 54.8188 35.2899 54.2788 34.7199C52.8688 33.2099 40.0788 15.0899 38.7988 13.4599C37.9288 12.3399 37.2288 11.7299 36.4088 11.5899C35.7288 11.3699 35.1188 11.1199 34.5088 11.1099C34.0388 11.1099 33.3188 11.4199 33.1088 11.8099C27.2788 22.7299 17.8588 41.4699 12.0588 52.3999C8.33878 59.4299 4.59877 66.4399 0.868774 73.4699C0.528774 74.1099 0.198789 74.7499 0.00878906 75.5599C2.81879 73.6199 6.5288 73.2799 8.3288 69.5799C15.9488 53.9199 27.1188 31.1299 35.1088 14.9999C35.5788 15.6399 36.1088 16.3599 36.6888 17.1399C36.5488 17.3999 36.3988 17.6999 36.2188 18.0699C30.2588 30.1199 22.5688 46.3299 16.6088 58.3799C15.9988 59.6199 15.3488 60.8399 14.8488 62.1999C17.2888 60.9599 20.1488 60.6599 21.5388 57.6299C26.6688 46.4699 33.4688 31.7299 38.8988 20.1599C39.4588 20.9199 40.0288 21.7099 40.6188 22.5199C40.6088 22.5499 40.5988 22.5699 40.5788 22.5999C35.7988 32.8499 30.9788 43.0899 26.1688 53.3299C26.0988 53.4699 26.0688 53.6299 25.9288 54.0999C27.4588 53.6099 28.7088 53.2799 29.8888 52.7999C30.3488 52.6099 30.8188 52.1499 31.0188 51.6899C34.9588 42.9599 38.8488 34.2099 42.7788 25.4799C43.3288 26.2299 43.8788 26.9899 44.4288 27.7399C41.4988 34.3399 38.6088 40.8499 35.7188 47.3699C37.9488 47.6599 38.6788 47.2699 39.5188 45.4199C41.7988 40.4099 44.0588 35.3899 46.3588 30.3899C46.9188 31.1499 47.4688 31.8999 47.9988 32.6299C46.3388 36.2599 44.6888 39.8699 42.9288 43.7099C44.4988 43.3899 45.7288 43.2399 46.8688 42.8499C47.3988 42.6699 47.9188 42.0699 48.1788 41.5399C49.0288 39.7599 49.7288 37.9099 50.5688 36.1399C51.1788 36.9699 51.7388 37.7399 52.2488 38.4199C50.7288 41.8699 49.1888 51.3599 47.5188 55.1599C50.2588 53.6999 52.5988 46.5399 54.8688 45.2299C55.1588 45.0599 55.2488 44.3499 55.2588 43.8899C55.3088 41.8799 55.4888 38.8799 55.3388 36.8799C55.3288 36.7099 55.2888 36.5699 55.2488 36.4499" fill="white"/>
<path d="M113.939 73.4601C110.209 66.4401 106.469 59.4201 102.749 52.4001C96.9488 41.4601 87.5389 22.7201 81.6989 11.8001C81.4889 11.4101 80.7789 11.1001 80.2989 11.1001C79.6889 11.1001 79.0889 11.3701 78.3989 11.5801C77.5789 11.7201 76.8789 12.3301 76.0089 13.4501C74.7289 15.0801 61.9389 33.2001 60.5289 34.7101C59.9889 35.2901 59.6688 35.8501 59.5688 36.4401C59.5188 36.5601 59.4889 36.7001 59.4789 36.8701C59.3189 38.8701 59.5088 41.8701 59.5588 43.8801C59.5688 44.3401 59.6489 45.0501 59.9489 45.2201C62.2189 46.5201 64.5489 53.6801 67.2989 55.1501C65.6289 51.3401 64.0788 41.8601 62.5688 38.4101C63.0788 37.7301 63.6388 36.9601 64.2488 36.1301C65.0888 37.9001 65.7889 39.7601 66.6389 41.5301C66.8889 42.0701 67.4189 42.6601 67.9489 42.8401C69.0889 43.2301 70.3189 43.3801 71.8889 43.7001C70.1289 39.8501 68.4788 36.2501 66.8188 32.6201C67.3488 31.8901 67.8989 31.1401 68.4589 30.3801C70.7589 35.3801 73.0189 40.4001 75.2989 45.4101C76.1389 47.2601 76.8689 47.6401 79.0989 47.3601C76.2089 40.8401 73.3189 34.3301 70.3889 27.7301C70.9389 26.9801 71.4889 26.2201 72.0389 25.4701C75.9689 34.2001 79.8589 42.9501 83.7989 51.6801C84.0089 52.1401 84.4689 52.6001 84.9289 52.7901C86.1089 53.2701 87.3589 53.6001 88.8889 54.0901C88.7389 53.6201 88.7089 53.4601 88.6489 53.3201C83.8389 43.0801 79.0189 32.8501 74.2389 22.5901C74.2289 22.5601 74.2089 22.5401 74.1989 22.5101C74.7889 21.7001 75.3689 20.9101 75.9189 20.1501C81.3489 31.7201 88.1489 46.4601 93.2789 57.6201C94.6689 60.6501 97.5289 60.9501 99.9689 62.1901C99.4689 60.8301 98.8289 59.6101 98.2089 58.3701C92.2489 46.3201 84.5589 30.1101 78.5989 18.0601C78.4189 17.6901 78.2688 17.3901 78.1288 17.1301C78.6988 16.3501 79.2289 15.6301 79.7089 14.9901C87.6989 31.1201 98.8789 53.9101 106.489 69.5701C108.289 73.2701 111.999 73.6101 114.809 75.5501C114.619 74.7401 114.289 74.1001 113.949 73.4601" fill="white"/>
<path d="M70.0084 18.59L63.9784 9.04L64.4784 4.52H60.9584L65.4784 0H53.4184C51.4084 0 49.1684 3.85 49.1684 3.85H45.3684C40.3384 6.19 45.3684 11.06 45.3684 11.06C46.1184 7.29 50.1384 7.79 50.1384 7.79C52.6484 8.29 51.8584 11.61 51.8584 11.61L45.3684 18.59H50.3984L57.4384 30.65L64.3184 18.59H70.0084Z" fill="white"/>
<path d="M0.328417 97.6099C-0.00158307 97.3499 -0.131556 97.1499 0.168444 96.6299L1.33843 94.6099C1.59843 94.1499 2.15841 94.1499 2.44841 94.3799C3.78841 95.3899 5.24839 96.3999 7.36839 96.3999C9.0584 96.3999 10.3284 95.2899 10.3284 93.8899C10.3284 92.2299 8.9284 91.0899 6.1884 89.9799C3.1284 88.7399 0.0684072 86.7899 0.0684072 82.9399C0.0684072 80.0399 2.21842 76.6899 7.39842 76.6899C10.7184 76.6899 13.2584 78.3799 13.9084 78.8699C14.2384 79.0699 14.3284 79.6199 14.1084 79.9399L12.8684 81.7999C12.6084 82.1899 12.1184 82.4499 11.7284 82.1899C10.3284 81.3099 8.98841 80.3999 7.19841 80.3999C5.40841 80.3999 4.32842 81.4399 4.32842 82.6799C4.32842 84.2099 5.52844 85.2499 8.16844 86.3299C11.3284 87.5999 14.9784 89.4899 14.9784 93.6899C14.9784 97.0499 12.0785 100.14 7.48845 100.14C3.38845 100.14 1.26841 98.4099 0.318407 97.5999" fill="white"/>
<path d="M17.168 77.6398C17.168 77.3098 17.458 77.0198 17.788 77.0198H20.8879C21.2479 77.0198 21.5079 77.3098 21.5079 77.6398V91.2198C21.5079 93.9898 23.398 95.9098 26.228 95.9098C29.058 95.9098 30.988 93.9898 30.988 91.2498V77.6298C30.988 77.2998 31.248 77.0098 31.608 77.0098H34.6979C35.0279 77.0098 35.3179 77.2998 35.3179 77.6298V91.4398C35.3179 96.3898 31.378 100.14 26.228 100.14C21.078 100.14 17.168 96.3898 17.168 91.4398V77.6298V77.6398Z" fill="white"/>
<path d="M41.6288 77.1902C41.6588 76.9302 41.8588 76.7002 42.2188 76.7002H42.7389C42.9989 76.7002 43.1988 76.8302 43.2888 77.0302L50.4588 92.4102H50.5588L57.7288 77.0302C57.8288 76.8302 57.9888 76.7002 58.2788 76.7002H58.7989C59.1589 76.7002 59.3488 76.9302 59.3888 77.1902L63.2288 99.0802C63.3288 99.5402 63.0688 99.8302 62.6388 99.8302H59.6789C59.3889 99.8302 59.1288 99.5702 59.0588 99.3402L57.1388 86.9902H57.0388L51.3388 99.7902C51.2788 99.9902 51.0788 100.15 50.7888 100.15H50.1988C49.9088 100.15 49.7388 99.9902 49.6488 99.7902L43.8788 86.9902H43.7788L41.8888 99.3402C41.8588 99.5702 41.5989 99.8302 41.2989 99.8302H38.3688C37.9488 99.8302 37.6888 99.5402 37.7488 99.0802L41.6288 77.1902Z" fill="white"/>
<path d="M68.539 77.1902C68.569 76.9302 68.7689 76.7002 69.1289 76.7002H69.649C69.909 76.7002 70.1089 76.8302 70.1989 77.0302L77.3689 92.4102H77.469L84.6389 77.0302C84.7389 76.8302 84.8989 76.7002 85.1889 76.7002H85.709C86.069 76.7002 86.259 76.9302 86.299 77.1902L90.1389 99.0802C90.2389 99.5402 89.979 99.8302 89.549 99.8302H86.589C86.299 99.8302 86.039 99.5702 85.969 99.3402L84.049 86.9902H83.9489L78.2489 99.7902C78.1889 99.9902 77.9889 100.15 77.6989 100.15H77.109C76.819 100.15 76.6489 99.9902 76.5589 99.7902L70.789 86.9902H70.6889L68.799 99.3402C68.769 99.5702 68.509 99.8302 68.209 99.8302H65.279C64.859 99.8302 64.599 99.5402 64.659 99.0802L68.539 77.1902Z" fill="white"/>
<path d="M96.4488 77.02H93.4188C93.0764 77.02 92.7988 77.2976 92.7988 77.64V99.2C92.7988 99.5424 93.0764 99.82 93.4188 99.82H96.4488C96.7912 99.82 97.0688 99.5424 97.0688 99.2V77.64C97.0688 77.2976 96.7912 77.02 96.4488 77.02Z" fill="white"/>
<path d="M104.659 80.93H99.6786C99.3186 80.93 99.0586 80.64 99.0586 80.31V77.64C99.0586 77.31 99.3186 77.02 99.6786 77.02H113.919C114.279 77.02 114.539 77.31 114.539 77.64V80.31C114.539 80.64 114.279 80.93 113.919 80.93H108.939V99.2C108.939 99.53 108.649 99.82 108.319 99.82H105.289C104.959 99.82 104.669 99.53 104.669 99.2V80.93H104.659Z" fill="white"/>
<path d="M35.7685 72.2898C35.5785 72.1398 35.5086 72.0298 35.6786 71.7298L36.3485 70.5698C36.4985 70.3098 36.8186 70.3098 36.9886 70.4398C37.7586 71.0198 38.5985 71.5998 39.8185 71.5998C40.7885 71.5998 41.5185 70.9598 41.5185 70.1598C41.5185 69.1998 40.7085 68.5498 39.1385 67.9098C37.3785 67.1998 35.6185 66.0698 35.6185 63.8598C35.6185 62.1898 36.8585 60.2598 39.8385 60.2598C41.7485 60.2598 43.2085 61.2298 43.5885 61.5198C43.7785 61.6298 43.8285 61.9498 43.6985 62.1398L42.9886 63.2098C42.8386 63.4298 42.5585 63.5798 42.3285 63.4298C41.5185 62.9198 40.7585 62.3998 39.7185 62.3998C38.6785 62.3998 38.0685 62.9998 38.0685 63.7098C38.0685 64.5898 38.7585 65.1898 40.2785 65.8098C42.0985 66.5398 44.1985 67.6298 44.1985 70.0498C44.1985 71.9798 42.5285 73.7598 39.8885 73.7598C37.5285 73.7598 36.3085 72.7698 35.7685 72.2998" fill="white"/>
<path d="M49.0885 60.8998C49.0185 60.6398 49.1685 60.4498 49.4285 60.4498H51.1485C51.2985 60.4498 51.4485 60.5798 51.4885 60.7098L53.4384 68.1898H53.5084L56.4885 60.4698C56.5285 60.3598 56.6184 60.2598 56.8084 60.2598H57.1485C57.3385 60.2598 57.4285 60.3498 57.4685 60.4698L60.4685 68.1898H60.5385L62.4484 60.7098C62.4884 60.5798 62.6385 60.4498 62.7885 60.4498H64.5084C64.7684 60.4498 64.9185 60.6398 64.8485 60.8998L61.3084 73.4998C61.2684 73.6498 61.1185 73.7598 60.9685 73.7598H60.6685C60.4985 73.7598 60.3885 73.6698 60.3485 73.5498L56.9984 65.0598H56.9085L53.5885 73.5498C53.5285 73.6598 53.4585 73.7598 53.2685 73.7598H52.9685C52.8185 73.7598 52.6684 73.6498 52.6284 73.4998L49.0885 60.8998Z" fill="white"/>
<path d="M70.6084 60.7999C70.6084 60.6099 70.7584 60.4399 70.9684 60.4399H78.5984C78.8084 60.4399 78.9584 60.6099 78.9584 60.7999V62.3399C78.9584 62.5299 78.8084 62.6999 78.5984 62.6999H73.0484V66.2199H77.6784C77.8684 66.2199 78.0384 66.3899 78.0384 66.5799V68.1199C78.0384 68.3099 77.8684 68.4799 77.6784 68.4799H73.0484V73.2199C73.0484 73.4099 72.8784 73.5799 72.6884 73.5799H70.9684C70.7584 73.5799 70.6084 73.4099 70.6084 73.2199V60.8099V60.7999Z" fill="white"/>
<path d="M51.4082 54.9102L57.5782 48.7402L63.7482 54.9102" fill="white"/>
</svg>

`;

// Each country can now have MULTIPLE logos
const COUNTRIES = [
  // US States
  { name: "Alabama", lat: 32.806671, lng: -86.79113, logos: [AlabamaLogo] },
  { name: "Alaska", lat: 61.370716, lng: -152.404419, logos: [AlaskaLogo] },
  { name: "Colorado", lat: 39.059811, lng: -105.311104, logos: [ColoradoLogo] },
  { name: "Hawaii", lat: 21.094318, lng: -157.498337, logos: [HawaiiLogo] },
  { name: "Idaho", lat: 44.240459, lng: -114.478828, logos: [IdahoLogo] },
  {
    name: "Louisiana",
    lat: 30.984297,
    lng: -91.962332,
    logos: [LouisianaLogo],
  },
  {
    name: "New Mexico",
    lat: 34.840515,
    lng: -106.248482,
    logos: [NewMexicoLogo],
  },
  {
    name: "North Dakota",
    lat: 47.528912,
    lng: -99.784012,
    logos: [NorthDakotaLogo],
  },
  { name: "Oklahoma", lat: 35.565342, lng: -97.928917, logos: [OklahomaLogo] },
  {
    name: "Wisconsin",
    lat: 44.268543,
    lng: -89.616508,
    logos: [WisconsinLogo],
  },
  { name: "Wyoming", lat: 42.755966, lng: -107.30249, logos: [WyomingLogo] },
  {
    name: "Texas",
    lat: 31.9686,
    lng: -99.9018,
    logos: [TexasLogo, TexasLogo2],
  },

  // Canadian Provinces/Territories
  { name: "Alberta", lat: 53.9332706, lng: -116.5765035, logos: [AlbertaLogo] },
  { name: "Ontario", lat: 51.2538, lng: -85.3232, logos: [OntarioLogo] },
  {
    name: "New South Wales",
    lat: -31.253218,
    lng: 146.921099,
    logos: [NewSouthWalesLogo],
  },
  {
    name: "Northwest Territories",
    lat: 64.8255,
    lng: -124.8457,
    logos: [NorthwestTerritoriesLogo],
  },
  { name: "Kahnawake", lat: 45.4167, lng: -73.6833, logos: [KahnawakeLogo] },
  {
    name: "Little Red River Cree Nation",
    lat: 56.5,
    lng: -115.0,
    logos: [LittleRedRiverLogo],
  },

  // European Countries
  { name: "Albania", lat: 41.1533, lng: 20.1683, logos: [AlbaniaLogo] },
  { name: "Austria", lat: 47.5162, lng: 14.5501, logos: [AustriaLogo] },
  { name: "Belgium", lat: 50.5039, lng: 4.4699, logos: [BelgiumLogo] },
  { name: "Denmark", lat: 56.2639, lng: 9.5018, logos: [DenmarkLogo] },
  {
    name: "Finland",
    lat: 61.9241,
    lng: 25.7482,
    logos: [FinlandLogo, FinlandLogo2],
  },
  { name: "France", lat: 46.2276, lng: 2.2137, logos: [FranceLogo] },
  { name: "Germany", lat: 51.1657, lng: 10.4515, logos: [GermanyLogo] },
  {
    name: "Greece",
    lat: 39.0742,
    lng: 21.8243,
    logos: [GreeceLogo, GreeceLogo2],
  },
  { name: "Ireland", lat: 53.1424, lng: -7.6921, logos: [IrelandLogo] },
  { name: "Italy", lat: 41.8719, lng: 12.5674, logos: [ItalyLogo] },
  { name: "Kosovo", lat: 42.6026, lng: 20.902, logos: [KosovoLogo] },
  { name: "Luxembourg", lat: 49.8153, lng: 6.1296, logos: [LuxembourgLogo] },
  { name: "Malta", lat: 35.9375, lng: 14.3754, logos: [MaltaLogo, MaltaLogo2] },
  { name: "Monaco", lat: 43.7384, lng: 7.4246, logos: [MonacoLogo] },
  { name: "Norway", lat: 60.472, lng: 8.4689, logos: [NorwayLogo] },
  { name: "Poland", lat: 51.9194, lng: 19.1451, logos: [PolandLogo] },
  // {
  //   name: "Russia",
  //   lat: 61.524,
  //   lng: 105.3188,
  //   logos: [RussiaLogo, RussiaLogo2],
  // },
  { name: "Slovania", lat: 46.1512, lng: 14.9955, logos: [SlovaniaLogo] },
  { name: "Spain", lat: 40.4637, lng: -3.7492, logos: [SpainLogo] },
  {
    name: "United Kingdom",
    lat: 55.3781,
    lng: -3.436,
    logos: [UKLogo, UKLogo2],
  },
  { name: "Turkey", lat: 38.9637, lng: 35.2433, logos: [TurkeyLogo] },

  // Asian Countries
  {
    name: "Azerbaijan",
    lat: 40.1431,
    lng: 47.5769,
    logos: [AzerbaijanLogo, AzerbaijanLogo2],
  },
  {
    name: "Bahrain",
    lat: 26.0667,
    lng: 50.5577,
    logos: [BahrainLogo, BahrainLogo2],
  },
  { name: "Bhutan", lat: 27.5142, lng: 90.4336, logos: [BhutanLogo] },
  { name: "Brunei", lat: 4.5353, lng: 114.7277, logos: [BruneiLogo] },
  {
    name: "China",
    lat: 35.8617,
    lng: 104.1954,
    logos: [ChinaLogo, ChinaLogo2, ChinaLogo3, ChinaLogo4],
  },
  {
    name: "Hong Kong",
    lat: 22.3193,
    lng: 114.1694,
    logos: [HongKongLogo1, HongKongLogo2, HongKongLogo3],
  },
  { name: "India", lat: 20.5937, lng: 78.9629, logos: [IndiaLogo] },
  {
    name: "Indonesia",
    lat: -0.7893,
    lng: 113.9213,
    logos: [IndonesiaLogo, IndonesiaLogo2],
  },
  // { name: "Iran", lat: 32.4279, lng: 53.688, logos: [IranLogo] },
  { name: "Israel", lat: 31.0461, lng: 34.8516, logos: [IsraelLogo] },
  { name: "Japan", lat: 36.2048, lng: 138.2529, logos: [JapanLogo] },
  {
    name: "Kazakhstan",
    lat: 48.0196,
    lng: 66.9237,
    logos: [KazakhstanLogo, KazakhstanLogo2],
  },
  { name: "Kuwait", lat: 29.3117, lng: 47.4818, logos: [KuwaitLogo] },
  {
    name: "Malaysia",
    lat: 4.2105,
    lng: 101.9758,
    logos: [MalaysiaLogo, MalaysiaLogo2],
  },
  { name: "Mongolia", lat: 46.8625, lng: 103.8467, logos: [MongoliaLogo] },
  { name: "Oman", lat: 21.5126, lng: 55.9233, logos: [OmanLogo] },
  { name: "Palestine", lat: 31.9522, lng: 35.2332, logos: [PalestineLogo] },
  { name: "Philippines", lat: 12.8797, lng: 121.774, logos: [PhilippinesLogo] },
  { name: "Qatar", lat: 25.3548, lng: 51.1839, logos: [QatarLogo] },
  {
    name: "Saudi Arabia",
    lat: 23.8859,
    lng: 45.0792,
    logos: [SaudiArabiaLogo],
  },
  {
    name: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    logos: [SingaporeLogo, SingaporeLogo2],
  },
  { name: "South Korea", lat: 35.9078, lng: 127.7669, logos: [SouthKoreaLogo] },
  { name: "Taiwan", lat: 23.6978, lng: 120.9605, logos: [TaiwanLogo] },
  {
    name: "UAE",
    lat: 23.4241,
    lng: 53.8478,
    logos: [UAELogo, UAELogo2, UAELogo3, UAELogo4, UAELogo5, UAELogo6],
  },
  { name: "Uzbekistan", lat: 41.3775, lng: 64.5853, logos: [UzbekistanLogo] },
  { name: "Vietnam", lat: 14.0583, lng: 108.2772, logos: [VietnamLogo] },

  // African Countries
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
  {
    name: "South Africa",
    lat: -30.5595,
    lng: 22.9375,
    logos: [SouthAfricaLogo],
  },

  // Americas
  { name: "Bolivia", lat: -16.2902, lng: -63.5887, logos: [BoliviaLogo] },
  {
    name: "Brazil",
    lat: -14.235,
    lng: -51.9253,
    logos: [BrazilLogo, BrazilLogo2, BrazilLogo3],
  },
  {
    name: "Chile",
    lat: -35.6751,
    lng: -71.543,
    logos: [ChileLogo, ChileLogo2],
  },
  { name: "Mexico", lat: 23.6345, lng: -102.5528, logos: [MexicoLogo] },
  { name: "Panama", lat: 8.538, lng: -80.7821, logos: [PanamaLogo] },
  {
    name: "Trinidad & Tobago",
    lat: 10.6918,
    lng: -61.2225,
    logos: [TrinidadTobagoLogo],
  },

  // Oceania & Pacific
  { name: "Australia", lat: -25.2744, lng: 133.7751, logos: [AustraliaLogo] },
  { name: "Kiribati", lat: -3.3704, lng: -168.734, logos: [KiribatiLogo] },
  { name: "New Zealand", lat: -40.9006, lng: 174.886, logos: [NewZealandLogo] },
  {
    name: "Papua New Guinea",
    lat: -6.315,
    lng: 143.9555,
    logos: [PapuaNewGuineaLogo],
  },
  {
    name: "Republic of Nauru",
    lat: -0.5228,
    lng: 166.9315,
    logos: [RepublicOfNauruLogo],
  },
  { name: "Timor-Leste", lat: -8.8742, lng: 125.7275, logos: [TimorLesteLogo] },
  { name: "Tuvalu", lat: -7.1095, lng: 177.6493, logos: [TuvaluLogo] },

  // Other
  { name: "Cabo Verde", lat: 16.5388, lng: -24.0132, logos: [CaboVerdeLogo] },
];

const USA_BORDER_DATA = {
  type: "Feature",
  properties: { name: "United States", code: "US" },
  geometry: {
    type: "MultiPolygon",
    coordinates: [
      // Main contiguous US (more accurate northern border)
      [
        [
          [-122.84, 49.0],
          [-120.0, 49.0],
          [-117.03, 49.0],
          [-116.05, 49.0],
          [-113.0, 49.0],
          [-110.05, 49.0],
          [-107.05, 49.0],
          [-104.05, 49.0],
          [-100.65, 49.0],
          [-97.23, 49.0],
          [-95.16, 49.38],
          [-95.16, 49.0],
          [-94.82, 49.0],
          [-94.64, 48.84],
          [-94.32, 48.67],
          [-93.63, 48.61],
          [-92.61, 48.45],
          [-91.64, 48.14],
          [-90.83, 48.27],
          [-89.6, 48.01],
          [-89.27, 48.02],
          [-88.38, 48.3],
          [-87.44, 47.94],
          [-86.46, 47.55],
          [-85.65, 47.22],
          [-84.87, 46.9],
          [-84.78, 46.64],
          [-84.54, 46.54],
          [-84.14, 46.53],
          [-84.09, 46.28],
          [-83.89, 46.12],
          [-83.62, 46.12],
          [-83.47, 45.99],
          [-83.33, 45.82],
          [-82.55, 45.35],
          [-82.34, 44.75],
          [-82.13, 43.57],
          [-82.43, 42.98],
          [-82.89, 42.43],
          [-83.12, 42.08],
          [-83.14, 41.98],
          [-83.03, 41.83],
          [-82.69, 41.68],
          [-82.44, 41.68],
          [-81.28, 42.21],
          [-80.52, 42.37],
          [-79.76, 42.27],
          [-79.06, 42.27],
          [-78.92, 42.95],
          [-79.01, 43.27],
          [-79.17, 43.47],
          [-78.72, 43.63],
          [-77.74, 43.63],
          [-76.82, 43.63],
          [-76.5, 44.02],
          [-76.38, 44.1],
          [-75.31, 44.82],
          [-74.87, 45.0],
          [-73.35, 45.01],
          [-71.5, 45.01],
          [-71.4, 45.26],
          [-71.08, 45.3],
          [-70.66, 45.46],
          [-70.31, 45.91],
          [-69.99, 46.69],
          [-69.24, 47.45],
          [-68.89, 47.18],
          [-68.23, 47.35],
          [-67.79, 47.07],
          [-67.79, 45.7],
          [-67.13, 45.14],
          [-66.96, 44.81],
          [-68.03, 44.32],
          [-69.06, 43.98],
          [-70.11, 43.68],
          [-70.65, 43.09],
          [-70.81, 42.87],
          [-70.83, 42.34],
          [-70.49, 41.81],
          [-70.08, 41.78],
          [-70.18, 42.15],
          [-69.89, 41.92],
          [-69.97, 41.64],
          [-70.64, 41.48],
          [-71.12, 41.49],
          [-71.86, 41.32],
          [-72.29, 41.27],
          [-72.88, 41.22],
          [-73.71, 40.93],
          [-72.24, 40.99],
          [-71.95, 40.88],
          [-73.35, 40.63],
          [-73.98, 40.63],
          [-73.95, 40.75],
          [-74.26, 40.47],
          [-73.96, 40.43],
          [-74.18, 39.71],
          [-74.91, 38.94],
          [-74.98, 39.2],
          [-75.2, 39.25],
          [-75.53, 39.5],
          [-75.32, 38.96],
          [-75.07, 38.78],
          [-75.06, 38.4],
          [-75.38, 38.02],
          [-75.94, 37.22],
          [-76.03, 37.26],
          [-75.72, 37.94],
          [-76.23, 38.32],
          [-76.35, 39.15],
          [-76.54, 38.72],
          [-76.33, 38.08],
          [-76.99, 38.24],
          [-76.3, 37.92],
          [-76.25, 36.97],
          [-75.97, 36.89],
          [-75.87, 36.55],
          [-75.73, 35.55],
          [-76.36, 34.81],
          [-77.4, 34.51],
          [-78.05, 33.93],
          [-78.55, 33.86],
          [-79.06, 33.49],
          [-79.2, 33.16],
          [-80.3, 32.51],
          [-80.86, 32.03],
          [-81.34, 31.44],
          [-81.49, 30.73],
          [-81.31, 30.04],
          [-80.98, 29.18],
          [-80.54, 28.47],
          [-80.53, 28.04],
          [-80.06, 26.88],
          [-80.09, 26.21],
          [-80.38, 25.21],
          [-80.68, 25.08],
          [-81.17, 25.2],
          [-81.33, 25.64],
          [-81.71, 25.87],
          [-82.24, 26.73],
          [-82.71, 27.5],
          [-82.86, 27.89],
          [-82.65, 28.55],
          [-82.93, 29.1],
          [-83.71, 29.94],
          [-84.1, 30.09],
          [-85.11, 29.64],
          [-85.29, 29.69],
          [-85.77, 30.15],
          [-86.4, 30.4],
          [-87.53, 30.27],
          [-88.42, 30.39],
          [-89.18, 30.31],
          [-89.6, 30.18],
          [-89.41, 29.89],
          [-89.43, 29.49],
          [-89.22, 29.29],
          [-89.41, 29.16],
          [-89.78, 29.31],
          [-90.15, 29.12],
          [-90.88, 29.15],
          [-91.63, 29.68],
          [-92.5, 29.55],
          [-93.22, 29.78],
          [-93.84, 29.71],
          [-94.69, 29.48],
          [-95.6, 28.74],
          [-96.59, 28.31],
          [-97.14, 27.83],
          [-97.37, 27.38],
          [-97.38, 26.69],
          [-97.33, 26.21],
          [-97.14, 25.87],
          [-98.24, 26.06],
          [-99.02, 26.37],
          [-99.3, 26.84],
          [-99.52, 27.54],
          [-100.11, 28.11],
          [-100.46, 28.7],
          [-100.96, 29.38],
          [-101.66, 29.78],
          [-102.48, 29.76],
          [-103.11, 28.97],
          [-103.94, 29.27],
          [-104.46, 29.57],
          [-104.71, 30.13],
          [-105.04, 30.64],
          [-105.63, 31.08],
          [-106.14, 31.4],
          [-106.5, 31.75],
          [-108.24, 31.75],
          [-108.24, 31.34],
          [-111.07, 31.33],
          [-113.33, 32.04],
          [-114.82, 32.52],
          [-114.72, 32.72],
          [-115.99, 32.61],
          [-117.12, 32.53],
          [-117.3, 33.05],
          [-117.94, 33.62],
          [-118.41, 33.74],
          [-118.52, 34.03],
          [-119.08, 34.08],
          [-119.44, 34.35],
          [-120.37, 34.45],
          [-120.62, 34.61],
          [-120.74, 35.16],
          [-121.71, 36.16],
          [-122.55, 37.55],
          [-122.51, 37.78],
          [-122.95, 38.11],
          [-123.73, 38.95],
          [-123.87, 39.77],
          [-124.39, 40.31],
          [-124.18, 41.14],
          [-124.21, 42.0],
          [-124.53, 42.77],
          [-124.14, 43.71],
          [-124.02, 44.62],
          [-123.9, 45.52],
          [-124.08, 46.86],
          [-124.4, 47.72],
          [-124.69, 48.18],
          [-124.57, 48.38],
          [-123.12, 48.04],
          [-122.59, 47.1],
          [-122.34, 47.36],
          [-122.5, 48.18],
          [-122.84, 49.0],
        ],
      ],
      // Alaska
      [
        [
          [-130.0, 55.91],
          [-130.53, 54.8],
          [-131.09, 55.18],
          [-131.97, 55.5],
          [-132.25, 56.37],
          [-133.54, 57.18],
          [-134.08, 58.12],
          [-135.04, 58.19],
          [-136.63, 58.21],
          [-137.8, 58.5],
          [-139.87, 59.54],
          [-140.83, 59.73],
          [-142.57, 60.08],
          [-143.96, 60.0],
          [-145.93, 60.46],
          [-147.11, 60.88],
          [-148.22, 60.67],
          [-148.02, 59.98],
          [-148.57, 59.91],
          [-149.73, 59.71],
          [-150.61, 59.37],
          [-151.72, 59.16],
          [-151.86, 59.74],
          [-151.41, 60.73],
          [-150.35, 61.03],
          [-150.62, 61.28],
          [-151.9, 60.73],
          [-152.58, 60.06],
          [-154.02, 59.35],
          [-153.29, 58.86],
          [-154.23, 58.15],
          [-155.31, 57.73],
          [-156.31, 57.42],
          [-156.56, 56.98],
          [-158.12, 56.46],
          [-158.43, 55.99],
          [-159.6, 55.57],
          [-160.29, 55.64],
          [-161.22, 55.36],
          [-162.24, 55.02],
          [-163.07, 54.69],
          [-164.79, 54.4],
          [-164.94, 54.57],
          [-163.85, 55.04],
          [-162.87, 55.35],
          [-161.8, 55.89],
          [-160.56, 56.01],
          [-160.07, 56.42],
          [-158.68, 57.02],
          [-158.46, 57.22],
          [-157.72, 57.57],
          [-157.55, 58.33],
          [-157.04, 58.92],
          [-158.19, 58.62],
          [-158.52, 58.79],
          [-159.06, 58.42],
          [-159.71, 58.93],
          [-159.98, 58.57],
          [-160.36, 59.07],
          [-161.36, 58.67],
          [-161.97, 58.67],
          [-162.05, 59.27],
          [-161.87, 59.63],
          [-162.52, 59.99],
          [-163.82, 59.8],
          [-164.66, 60.27],
          [-165.35, 60.51],
          [-165.35, 61.07],
          [-166.12, 61.5],
          [-165.73, 62.07],
          [-164.92, 62.63],
          [-164.56, 63.15],
          [-163.75, 63.22],
          [-163.07, 63.06],
          [-162.26, 63.54],
          [-161.53, 63.46],
          [-160.77, 63.77],
          [-160.96, 64.22],
          [-161.52, 64.4],
          [-160.78, 64.79],
          [-161.39, 64.78],
          [-162.45, 64.56],
          [-162.76, 64.34],
          [-163.55, 64.56],
          [-164.96, 64.45],
          [-166.43, 64.69],
          [-166.85, 65.09],
          [-168.11, 65.67],
          [-166.71, 66.09],
          [-164.48, 66.58],
          [-163.65, 66.58],
          [-163.79, 66.08],
          [-161.68, 66.12],
          [-162.49, 66.74],
          [-163.72, 67.12],
          [-164.43, 67.62],
          [-165.39, 68.04],
          [-166.76, 68.36],
          [-166.2, 68.88],
          [-164.43, 68.92],
          [-163.17, 69.37],
          [-162.93, 69.86],
          [-161.91, 70.33],
          [-160.93, 70.45],
          [-159.04, 70.89],
          [-158.12, 70.82],
          [-156.58, 71.36],
          [-155.07, 71.15],
          [-154.34, 70.7],
          [-153.9, 70.89],
          [-152.21, 70.83],
          [-152.27, 70.6],
          [-150.74, 70.43],
          [-149.72, 70.53],
          [-147.61, 70.21],
          [-145.69, 70.12],
          [-144.92, 69.99],
          [-143.59, 70.15],
          [-142.07, 69.85],
          [-140.99, 69.71],
          [-140.99, 60.31],
          [-140.01, 60.28],
          [-139.04, 60.0],
          [-138.34, 59.56],
          [-137.45, 58.9],
          [-136.48, 59.46],
          [-135.47, 59.79],
          [-134.95, 59.27],
          [-134.67, 58.86],
          [-133.4, 58.41],
          [-132.73, 57.69],
          [-131.71, 56.55],
          [-130.01, 55.91],
          [-130.0, 55.91],
        ],
      ],
      // Hawaii
      [
        [
          [-155.5, 19.08],
          [-155.25, 19.4],
          [-154.81, 19.51],
          [-154.83, 19.7],
          [-155.22, 19.99],
          [-155.52, 20.03],
          [-155.89, 19.87],
          [-155.89, 19.34],
          [-156.07, 19.73],
          [-156.02, 20.27],
          [-156.38, 20.6],
          [-156.71, 20.77],
          [-156.97, 20.92],
          [-157.32, 21.09],
          [-157.25, 21.21],
          [-156.75, 21.18],
          [-156.0, 20.92],
          [-155.99, 20.76],
          [-155.63, 20.93],
          [-155.19, 20.83],
          [-155.06, 20.64],
          [-154.81, 20.27],
          [-154.83, 19.86],
          [-155.22, 19.23],
          [-155.5, 19.08],
        ],
      ],
    ],
  },
};

const TEXAS_BORDER_DATA = {
  type: "Feature",
  properties: { name: "Texas", code: "TX" },
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        // West Texas & El Paso Area
        [-106.645646, 31.865857],
        [-106.528576, 31.783645],

        // Panhandle Western Edge (The 103rd Meridian "Zig-Zag")
        [-103.041, 32.0], // Adjusting for 1859 survey error
        [-103.041, 36.500704], // Northern Panhandle peak

        // North Border (Oklahoma & Red River)
        [-100.0, 36.500704], // Northeast Panhandle corner
        [-100.0, 34.5639],
        [-94.617919, 33.637], // Red River boundary area

        // Northeast & East Border (Arkansas & Louisiana)
        [-94.043, 33.019], // TX-AR-LA Tri-point
        [-93.508039, 31.843], // Easternmost longitude
        [-93.82, 29.76], // Mouth of Sabine River

        // Gulf Coast (Refined Curve)
        [-94.815, 29.347],
        [-97.38, 27.35],

        // South Texas Tip (Cameron County)
        [-97.149, 25.837048], // Corrected Southernmost Point
        [-98.2, 26.008],

        // Rio Grande Boundary (Westward)
        [-100.0, 26.5],
        [-104.5, 30.5],
        [-106.4, 31.75],

        // Close back to El Paso
        [-106.645646, 31.865857],
      ],
    ],
  },
};

export default function GlobeComponent() {
  const globeRef = useRef();
  // const isMobile = window.innerWidth <= 768;
  // const globeSize = isMobile
  //   ? Math.min(window.innerWidth, window.innerHeight * 0.7)
  //   : window.innerWidth;

  const isMobile = window.innerWidth <= 768;

  let globeSize;
  if (isMobile) {
    // Mobile: scale globe to fit screen
    globeSize = Math.min(window.innerWidth, window.innerHeight * 0.7);
  } else {
    // Desktop: keep original size (no change)
    globeSize = null; // or set to undefined
  }

  const hoverTimeoutRef = useRef(null);
  const lastHoveredKeyRef = useRef(null);
  const leaveSeqRef = useRef(0);
  const lastNonNullHoverAtRef = useRef(0);
  const [hovered, setHovered] = useState(null);
  const [enableZoom, setEnableZoom] = useState(false);
  const [isOverGlobe, setIsOverGlobe] = useState(false);
  const containerRef = useRef();

  /* ---------- CONTROLS ---------- */
  useEffect(() => {
    const controls = globeRef.current.controls();
    controls.autoRotate = false;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.8;
    controls.minDistance = 180;
    controls.maxDistance = 320;
  }, []);

  useEffect(() => {
    globeRef.current.controls().enableZoom = enableZoom;
  }, [enableZoom]);

  /* ---------- DETECT IF MOUSE IS OVER GLOBE SPHERE ---------- */
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current || !globeRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Calculate distance from center
      const dx = mouseX - centerX;
      const dy = mouseY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Globe radius is approximately 35-40% of container width
      const globeRadius = rect.width * 0.38;

      const overGlobe = distance <= globeRadius;
      setIsOverGlobe(overGlobe);
      setEnableZoom(overGlobe);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  /* ---------- PREVENT SCROLL ONLY WHEN OVER GLOBE ---------- */
  useEffect(() => {
    const handleWheel = (e) => {
      if (isOverGlobe) {
        e.preventDefault();
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
      return () => container.removeEventListener("wheel", handleWheel);
    }
  }, [isOverGlobe]);

  /* ---------- HOVER HANDLING (NO FLICKER) ---------- */
  const handleHover = useCallback((point) => {
    // Check if the point is valid (has logos and is a valid marker)
    if (point && point.logos && point.logos.length > 0) {
      // Check if the hovered point is different from the last hovered point
      if (lastHoveredKeyRef.current !== point.name) {
        setHovered(point); // Only set state when the hovered point is different
        lastHoveredKeyRef.current = point.name; // Update last hovered point
      }
    } else if (!point) {
      // Clear timeout if no point is hovered (e.g., mouse leaves)
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      hoverTimeoutRef.current = setTimeout(() => {
        setHovered(null);
        lastHoveredKeyRef.current = null;
      }, 300); // Delay for smooth removal
    }
  }, []);

  const tooltipStyle = {
    position: "absolute",
    bottom: "80px", // Fixed bottom offset for consistent placement
    left: "50%",
    transform: "translateX(-50%)", // Center tooltip horizontally
    background: "rgba(243, 243, 243, 0.85)",
    border: "1px solid rgba(148,163,184,0.35)",
    boxShadow: "0 18px 45px rgba(15,23,42,0.85)",
    padding: "14px 18px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    pointerEvents: "none", // Prevent tooltip from intercepting mouse events
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    transition: "opacity 0.3s ease", // Smooth opacity transition for fade-in/fade-out
  };

  const tooltipTextStyle = {
    color: "#000000",
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: 0.3,
  };

  const tooltipLogosStyle = {
    display: "flex",
    gap: 12,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  };
  // Memoize arc object so react-globe.gl/three-globe doesn't constantly recreate meshes
  const arcsData = useMemo(() => {
    if (!hovered) return [];
    const key = hovered.name ?? `${hovered.lat}-${hovered.lng}`;
    return [
      {
        startLat: hovered.lat,
        startLng: hovered.lng,
        endLat: TEXAS.lat,
        endLng: TEXAS.lng,
        key,
      },
    ];
  }, [hovered]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: isMobile ? "70vh" : "100vh",
        position: "relative",
        cursor: isOverGlobe ? "grab" : "default",
      }}
      onMouseLeave={() => {
        setEnableZoom(false);
        setIsOverGlobe(false);
        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }
        leaveSeqRef.current += 1;
        lastHoveredKeyRef.current = null;
        setHovered(null);
      }}
    >
      <Globe
        ref={globeRef}
        width={globeSize || undefined} // undefined lets it use default / container size
        height={globeSize || undefined} // same here
        enableZoom={false}
        rotateSpeed={0.25}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        showGraticules
        graticulesColor="rgba(148,163,184,0.25)"
        /* ---------- DOT MARKERS (TEXAS INCLUDED) ---------- */
        pointsData={[
          ...COUNTRIES.filter((d) => d.name !== "Texas"),
          {
            name: "TexasDot",
            lat: TEXAS.lat,
            lng: TEXAS.lng,
          },
        ]}
        pointLat="lat"
        pointLng="lng"
        pointRadius={(d) => (d.name === "TexasDot" ? 0.9 : 0.8)}
        pointColor={(d) => (d.name === "TexasDot" ? "#FFFFFF" : "#FFFFFF")}
        pointAltitude={0.02} // Reduced point altitude for better positioning
        pointResolution={18}
        onPointHover={handleHover}
        /* ---------- TEXAS SVG AND TEXT (COMBINED) ---------- */
        htmlElementsData={[
          {
            lat: TEXAS.lat,
            lng: TEXAS.lng,
            svgElement: TEXAS_SVG,
            text: "TEXAS",
          },
        ]}
        htmlLat="lat"
        htmlLng="lng"
        htmlAltitude={0.12}
        htmlElement={(d) => {
          const el = document.createElement("div");
          el.style.pointerEvents = "none";
          el.style.transform = "translate(-50%, -150%)";

          el.innerHTML = `
      <div style="width: 42px; display: flex; justify-content: center; align-items: center;">
        ${d.svgElement}
      </div>
      <div style="color: #ffffff; font-weight: 700; font-size: 12px; letter-spacing: 1px; text-align: center;">
        ${d.text}
      </div>
    `;
          return el;
        }}
        labelAltitude={-0.015}
        arcsData={arcsData}
        arcStartLat={(d) => d.startLat}
        arcStartLng={(d) => d.startLng}
        arcEndLat={(d) => d.endLat}
        arcEndLng={(d) => d.endLng}
        arcColor={() => ["rgba(175, 2, 0, 1)", "rgba(175, 2, 0, 1)"]}
        arcAltitude={0.45}
        arcStroke={1.8}
        arcDashLength={10}
        arcDashGap={0.2}
        arcDashAnimateTime={2600}
        arcsTransitionDuration={0}
        arcCurveResolution={64}
        arcKey={(arc) => arc.key}
        polygonsData={[USA_BORDER_DATA, TEXAS_BORDER_DATA]}
        polygonCapColor={(d) =>
          d.properties.code === "TX" ? "rgba(175, 2, 0, 1)" : "rgba(0,33,71, 1)"
        }
        polygonSideColor={(d) =>
          d.properties.code === "TX" ? "rgba(175, 2, 0, 1)" : "rgba(0,33,71, 1)"
        }
        polygonAltitude={(d) => {
          if (d.properties.code === "TX") return 0.03; // Texas (focus)
          if (d.properties.code === "US") return 0.01; // USA base plate
          return 0;
        }}
        polygonStrokeWidth={2}
      />

      {/* TOOLTIP */}
      {hovered && (
        <div style={tooltipStyle}>
          <span style={tooltipTextStyle}>{hovered.name}</span>
          <div style={tooltipLogosStyle}>
            {(hovered.logos || []).map((logoSrc, idx) => (
              <img
                key={idx}
                src={logoSrc}
                alt={`${hovered.name} logo ${idx + 1}`}
                style={{ width: 120, height: 120, objectFit: "contain" }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}