"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "react-hot-toast";
import {
  Moon,
  Sun,
  Globe,
  Bell,
  WifiOff,
  Trash2,
  Download,
  Shield,
} from "lucide-react";

/**
 * Settings Page
 * 
 * User preferences and app settings.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState({
    theme: "system",
    language: "both",
    notifications: true,
    offlineMode: true,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // TODO: Save to localStorage/Firestore
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Settings saved!");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearCache = async () => {
    if (confirm("Clear all cached data? This will remove offline content.")) {
      try {
        // Clear IndexedDB
        const dbs = await indexedDB.databases();
        for (const db of dbs) {
          if (db.name) indexedDB.deleteDatabase(db.name);
        }
        // Clear Cache Storage
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
        toast.success("Cache cleared!");
      } catch (error) {
        toast.error("Failed to clear cache");
      }
    }
  };

  return (
    <AppShell title="Settings">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>
              Customize how the app looks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="flex gap-2">
                {[
                  { value: "light", label: "Light", icon: Sun },
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "system", label: "System", icon: Sun },
                ].map((option) => (
                  <Button
                    key={option.value}
                    variant={settings.theme === option.value ? "default" : "outline"}
                    onClick={() => setSettings({ ...settings, theme: option.value })}
                    className="flex-1"
                  >
                    <option.icon className="h-4 w-4 mr-2" />
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Language */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Language
            </CardTitle>
            <CardDescription>
              Choose your preferred language
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Display Language</Label>
              <div className="flex gap-2">
                {[
                  { value: "en", label: "English" },
                  { value: "ti", label: "ትግርኛ (Tigrinya)" },
                  { value: "both", label: "Both" },
                ].map((option) => (
                  <Button
                    key={option.value}
                    variant={settings.language === option.value ? "default" : "outline"}
                    onClick={() => setSettings({ ...settings, language: option.value })}
                    className="flex-1"
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              Manage notification preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-muted-foreground">
                  Get reminders to study
                </p>
              </div>
              <Button
                variant={settings.notifications ? "default" : "outline"}
                onClick={() =>
                  setSettings({ ...settings, notifications: !settings.notifications })
                }
              >
                {settings.notifications ? "On" : "Off"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Offline Mode */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <WifiOff className="h-5 w-5" />
              Offline Mode
            </CardTitle>
            <CardDescription>
              Access content without internet
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Enable Offline Mode</p>
                <p className="text-sm text-muted-foreground">
                  Download lessons for offline access
                </p>
              </div>
              <Button
                variant={settings.offlineMode ? "default" : "outline"}
                onClick={() =>
                  setSettings({ ...settings, offlineMode: !settings.offlineMode })
                }
              >
                {settings.offlineMode ? "Enabled" : "Disabled"}
              </Button>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Clear Cache</p>
                  <p className="text-sm text-muted-foreground">
                    Remove downloaded content
                  </p>
                </div>
                <Button variant="destructive" size="sm" onClick={handleClearCache}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data & Privacy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Data & Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Download My Data</p>
                <p className="text-sm text-muted-foreground">
                  Get a copy of your learning data
                </p>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <p className="font-medium text-destructive">Delete Account</p>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={isSaving} className="w-full">
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </AppShell>
  );
}
