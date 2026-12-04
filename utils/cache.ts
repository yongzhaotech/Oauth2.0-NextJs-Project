"use server";

import { revalidatePath } from "next/cache";

export const reloadAds = async () => {
    revalidatePath("/");
};

export const reloadUsers = async () => {
    revalidatePath("/users");
};
