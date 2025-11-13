import { redirect } from "next/navigation";

export default function HomePage() {
  // הדף הראשי מפנה ללוח הבקרה
  // ה-middleware יטפל בהפניה להתחברות אם המשתמש לא מחובר
  redirect("/dashboard");
}
