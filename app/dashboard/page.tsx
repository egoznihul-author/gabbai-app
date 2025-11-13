"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    // קבל את פרטי המשתמש המחובר
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setLoading(false);
    });
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>טוען...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b bg-white">
        <div className="container mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">לוח הבקרה - Gabbai App</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-stone-600">
              {user?.email}
            </span>
            <Button onClick={handleLogout} variant="outline" size="sm">
              התנתק
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">ברוך הבא!</h2>
            <p className="text-sm text-stone-600">
              זוהי מערכת ניהול גבאות לבית הכנסת. כאן תוכל לנהל את כל הפעילויות
              הקשורות לגבאות.
            </p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">תרומות</h2>
            <p className="text-sm text-stone-600">
              ניהול תרומות ועליות לתורה
            </p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">אנשי קשר</h2>
            <p className="text-sm text-stone-600">
              מאגר אנשי קשר ומשפחות
            </p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">תפילות</h2>
            <p className="text-sm text-stone-600">
              לוח שנה ותזמון תפילות
            </p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">דוחות</h2>
            <p className="text-sm text-stone-600">
              דוחות וסטטיסטיקות
            </p>
          </div>

          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">הגדרות</h2>
            <p className="text-sm text-stone-600">
              הגדרות מערכת וניהול משתמשים
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
