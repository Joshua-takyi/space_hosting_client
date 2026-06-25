// "use client";

// import { useEffect } from "react";
// // import { useTracking } from "@/hooks/use-tracking";

// interface Props {
//     venueId: string;
//     venueName: string;
//     city: string;
// }

// export function VenueViewTracker({ venueId, venueName, city }: Props) {
//     const { venueViewed } = useTracking();

//     useEffect(() => {
//         venueViewed(venueId, venueName, city);
//     }, [venueId]); // eslint-disable-line react-hooks/exhaustive-deps

//     return null;
// }
