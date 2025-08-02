// app/api/auth/[...nextauth]/route.ts

import { handlers } from "@/auth"; // Referring to the auth.ts file you created
export const { GET, POST } = handlers;
