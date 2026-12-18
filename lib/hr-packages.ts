import { collection, getDocs, query, where } from "firebase/firestore";

import { db } from "@/config/firebase";

export interface HrPackage {
  id: string;
  orgPrice: string;
  discountedPrice: string;
  label: string;
}

/** Server-side lookup of an HR certification package's pricing by label. */
export async function getHrPackage(label: string): Promise<HrPackage> {
  const empty: HrPackage = {
    id: "",
    orgPrice: "",
    discountedPrice: "",
    label: "",
  };

  try {
    const snapshot = await getDocs(
      query(collection(db, "hrPackages"), where("label", "==", label)),
    );

    if (snapshot.empty) return empty;

    const doc = snapshot.docs[0];
    const data = doc.data();

    return {
      id: doc.id,
      orgPrice: data.orgPrice ?? "",
      discountedPrice: data.discountedPrice ?? "",
      label: data.label ?? "",
    };
  } catch (error) {
    // eslint-disable-next-line no-console -- keep real errors visible in the logs
    console.error("Error fetching HR package:", error);

    return empty;
  }
}
