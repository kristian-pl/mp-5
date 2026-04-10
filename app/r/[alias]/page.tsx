import getUrlByAlias from "@/lib/getUrlByAlias";
import { redirect } from "next/navigation";

export default async function RedirectPage({params,}:
{ params: Promise<{ alias: string }>; }) {
    const { alias } = await params;

    const shortUrl = await getUrlByAlias(alias);

    if (shortUrl === null) {
        return redirect("/error");
    }
    return redirect(shortUrl.url);
}