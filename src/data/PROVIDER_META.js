import attLogo from "../assets/providerImages/att.png";
import comcastLogo from "../assets/providerImages/comcast.png";
import RingCentralLogo from "../assets/providerImages/ringcentral.png";
import spectrumLogo from "../assets/providerImages/spectrum.png";
import SpectrumVoipLogo from "../assets/providerImages/spectrumvoip.avif";
import Acc from "../assets/providerImages/acc.png";
export const PROVIDER_META = {
  spectrum: {
    id: "spectrum",
    name: "Spectrum Business",
    logo: spectrumLogo,
    startingPrice: "$80/mo",
    speed: "500 Mbps",
    conditions: "When Bundled",
  },

  att: {
    id: "att",
    name: "AT&T Business",
    logo: attLogo,
    startingPrice: "$70/mo",
    speed: "300 Mbps",
    conditions: "When Bundled",
  },

  comcast: {
    id: "comcast",
    name: "Comcast Business",
    logo: comcastLogo,
    startingPrice: "$55/mo",
    speed: "200 Mbps",
    conditions: "When Bundled",
  },

  acc: {
    id: "acc",
    name: "ACC Business",
    logo: Acc,
    startingPrice: "$70/mo",
    speed: "300 Mbps",
    conditions: "Tailored VoIP solution",
  },

  ringcentral: {
    id: "ringcentral",
    name: "RingCentral",
    logo: RingCentralLogo,
    startingPrice: "$20.00/line",
    speed: "Landline",
    conditions: "Tailored VoIP solution",
  },

  spectrumVoip: {
    id: "spectrumVoip",
    name: "Spectrum VoIP",
    logo: SpectrumVoipLogo,
    startingPrice: "$20.00/line",
    speed: "Landline",
    conditions: "Requires Spectrum Internet",
  },
};
