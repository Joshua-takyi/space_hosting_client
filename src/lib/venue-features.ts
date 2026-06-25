import {
  Wifi01Icon,
  EnergyIcon,
  Plug01Icon,
  Car01Icon,
  CarParking01Icon,
  KitchenUtensilsIcon,
  DrinkIcon,
  WheelchairIcon,
  Mic01Icon,
  Speaker01Icon,
  SnowIcon,
  HangerIcon,
  Diamond02Icon,
  Projector01Icon,
  Tv01Icon,
  ComputerScreenShareIcon,
  Stairs01Icon,
  Toilet01Icon,
  Wardrobe01Icon,
  Door01Icon,
  Package01Icon,
  TruckIcon,
  HeadphonesIcon,
  RecordIcon,
  LiveStreaming01Icon,
  MusicNote01Icon,
  Building03Icon,
  WeddingIcon,
  Presentation01Icon,
  BirthdayCakeIcon,
  Camera01Icon,
  UserGroup02Icon,
  Briefcase01Icon,
  ChurchIcon,
  FavouriteIcon,
  Sofa01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import type { VenueResponse, BudgetCategory } from "@/types";

type IconType = typeof Wifi01Icon;

export interface VenueFeature {
  key: keyof VenueResponse;
  label: string;
  icon: IconType;
}

/** Boolean event-type flags shown as "Best for" chips and the Event Type filter. */
export const EVENT_TYPES: VenueFeature[] = [
  { key: "supports_weddings", label: "Weddings", icon: WeddingIcon },
  { key: "supports_conferences", label: "Conferences", icon: Presentation01Icon },
  { key: "supports_birthdays", label: "Birthdays", icon: BirthdayCakeIcon },
  { key: "supports_concerts", label: "Concerts", icon: MusicNote01Icon },
  { key: "supports_exhibitions", label: "Exhibitions", icon: Building03Icon },
  { key: "supports_workshops", label: "Workshops", icon: Sofa01Icon },
  { key: "supports_religious_events", label: "Religious Events", icon: ChurchIcon },
  { key: "supports_corporate_events", label: "Corporate Events", icon: Briefcase01Icon },
  { key: "supports_photo_shoots", label: "Photo Shoots", icon: Camera01Icon },
  { key: "supports_networking", label: "Networking", icon: UserGroup02Icon },
  { key: "supports_funerals", label: "Funerals", icon: FavouriteIcon },
];

export const BUDGET_CATEGORIES: { value: BudgetCategory; label: string }[] = [
  { value: "budget", label: "Budget" },
  { value: "mid_range", label: "Mid-Range" },
  { value: "premium", label: "Premium" },
  { value: "luxury", label: "Luxury" },
];

export const BUDGET_LABELS: Record<BudgetCategory, string> = {
  budget: "Budget",
  mid_range: "Mid-Range",
  premium: "Premium",
  luxury: "Luxury",
};

/** Venue-type toggles (indoor/outdoor/covered). */
export const VENUE_TYPES: VenueFeature[] = [
  { key: "indoor", label: "Indoor", icon: Building03Icon },
  { key: "outdoor", label: "Outdoor", icon: SparklesIcon },
  { key: "covered_outdoor", label: "Covered Outdoor", icon: HangerIcon },
];

/** Facilities shown in the detail "Facilities" grid. */
export const FACILITY_FEATURES: VenueFeature[] = [
  { key: "kitchen_available", label: "Kitchen", icon: KitchenUtensilsIcon },
  { key: "bar_available", label: "Bar", icon: DrinkIcon },
  { key: "wifi_available", label: "WiFi", icon: Wifi01Icon },
  { key: "generator_available", label: "Generator", icon: EnergyIcon },
  { key: "backup_power_available", label: "Backup Power", icon: Plug01Icon },
  { key: "bridal_suite", label: "Bridal Suite", icon: Diamond02Icon },
  { key: "green_room", label: "Green Room", icon: Door01Icon },
  { key: "changing_rooms", label: "Changing Rooms", icon: Wardrobe01Icon },
  { key: "storage_room", label: "Storage Room", icon: Package01Icon },
  { key: "loading_bay", label: "Loading Bay", icon: TruckIcon },
];

/** AV & technical equipment shown in the detail page. */
export const AV_FEATURES: VenueFeature[] = [
  { key: "sound_system", label: "Sound System", icon: Speaker01Icon },
  { key: "microphones", label: "Microphones", icon: Mic01Icon },
  { key: "projector", label: "Projector", icon: Projector01Icon },
  { key: "led_screen", label: "LED Screen", icon: Tv01Icon },
  { key: "stage_available", label: "Stage", icon: ComputerScreenShareIcon },
  { key: "lighting_system", label: "Lighting System", icon: SparklesIcon },
  { key: "dj_booth", label: "DJ Booth", icon: HeadphonesIcon },
  { key: "recording_capabilities", label: "Recording", icon: RecordIcon },
  { key: "livestream_capabilities", label: "Livestream", icon: LiveStreaming01Icon },
];

/** Catering-related flags for the detail page. */
export const CATERING_FEATURES: VenueFeature[] = [
  { key: "inhouse_catering", label: "In-house catering", icon: KitchenUtensilsIcon },
  { key: "external_catering_allowed", label: "External catering allowed", icon: TruckIcon },
  { key: "bar_available", label: "Bar available", icon: DrinkIcon },
  { key: "alcohol_allowed", label: "Alcohol allowed", icon: DrinkIcon },
  { key: "outside_food_allowed", label: "Outside food allowed", icon: KitchenUtensilsIcon },
];

/** Key facility toggles surfaced in the search filter sidebar. */
export const KEY_FACILITY_FILTERS: { key: string; label: string; icon: IconType }[] = [
  { key: "wifi_available", label: "WiFi", icon: Wifi01Icon },
  { key: "generator_available", label: "Generator / Backup", icon: EnergyIcon },
  { key: "parking_available", label: "Parking", icon: CarParking01Icon },
  { key: "kitchen_available", label: "Kitchen", icon: KitchenUtensilsIcon },
  { key: "bar_available", label: "Bar", icon: DrinkIcon },
  { key: "wheelchair_accessible", label: "Accessible", icon: WheelchairIcon },
  { key: "stage_available", label: "Stage", icon: ComputerScreenShareIcon },
  { key: "sound_system", label: "Sound System", icon: Speaker01Icon },
  { key: "air_conditioned", label: "Air Conditioned", icon: SnowIcon },
];

export const ICONS = {
  parking: CarParking01Icon,
  car: Car01Icon,
  restroom: Toilet01Icon,
  elevator: Stairs01Icon,
  ac: SnowIcon,
  wheelchair: WheelchairIcon,
  indoor: Building03Icon,
  outdoor: SparklesIcon,
  covered: HangerIcon,
};
