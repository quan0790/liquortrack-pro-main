import { useState } from "react";
import { Store, Users, Bell, Shield } from "lucide-react";

// UI components
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

export default function Settings() {
  // Store Info
  const [storeInfo, setStoreInfo] = useState({
    name: "LiquorMIS Store",
    address: "123 Main Street, Nairobi",
    phone: "+254 700 123 456",
    email: "store@liquormis.com",
  });

  // Tax Settings
  const [taxSettings, setTaxSettings] = useState({
    vatRate: 16,
    includeVAT: true,
    printVAT: true,
  });

  // Notifications
  const [notifications, setNotifications] = useState({
    lowStock: true,
    expiryAlerts: true,
    dailySummary: true,
    threshold: 20,
  });

  // Security Settings
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    twoFA: false,
    sessionTimeout: 30,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
         <p className="text-white-500">Manage your store configuration</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Store Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5" /> Store Information
            </CardTitle>
            <CardDescription>Update your store details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={storeInfo.name}
                onChange={e => setStoreInfo({ ...storeInfo, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeAddress">Address</Label>
              <Input
                id="storeAddress"
                value={storeInfo.address}
                onChange={e => setStoreInfo({ ...storeInfo, address: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storePhone">Phone</Label>
              <Input
                id="storePhone"
                value={storeInfo.phone}
                onChange={e => setStoreInfo({ ...storeInfo, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeEmail">Email</Label>
              <Input
                id="storeEmail"
                type="email"
                value={storeInfo.email}
                onChange={e => setStoreInfo({ ...storeInfo, email: e.target.value })}
              />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* Tax Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Tax Configuration</CardTitle>
            <CardDescription>Manage tax settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vatRate">VAT Rate (%)</Label>
              <Input
                id="vatRate"
                type="number"
                value={taxSettings.vatRate}
                onChange={e => setTaxSettings({ ...taxSettings, vatRate: parseFloat(e.target.value) })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Include VAT in prices</Label>
                <p className="text-sm text-muted-foreground">Show prices with VAT included</p>
              </div>
              <Switch
                checked={taxSettings.includeVAT}
                onCheckedChange={checked => setTaxSettings({ ...taxSettings, includeVAT: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Print VAT on receipts</Label>
                <p className="text-sm text-muted-foreground">Display VAT breakdown on receipts</p>
              </div>
              <Switch
                checked={taxSettings.printVAT}
                onCheckedChange={checked => setTaxSettings({ ...taxSettings, printVAT: checked })}
              />
            </div>

            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" /> User Management
            </CardTitle>
            <CardDescription>Manage user accounts and roles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[{ name: "John Doe", role: "Admin", email: "john@liquormis.com" }, { name: "Jane Smith", role: "Cashier", email: "jane@liquormis.com" }].map((user, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="font-medium text-foreground">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-primary">{user.role}</p>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">Add New User</Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" /> Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Low Stock Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
              </div>
              <Switch
                checked={notifications.lowStock}
                onCheckedChange={checked => setNotifications({ ...notifications, lowStock: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Expiry Alerts</Label>
                <p className="text-sm text-muted-foreground">Alert for products nearing expiry</p>
              </div>
              <Switch
                checked={notifications.expiryAlerts}
                onCheckedChange={checked => setNotifications({ ...notifications, expiryAlerts: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Daily Sales Summary</Label>
                <p className="text-sm text-muted-foreground">Receive end-of-day sales reports</p>
              </div>
              <Switch
                checked={notifications.dailySummary}
                onCheckedChange={checked => setNotifications({ ...notifications, dailySummary: checked })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="alertThreshold">Low Stock Threshold</Label>
              <Input
                id="alertThreshold"
                type="number"
                value={notifications.threshold}
                onChange={e => setNotifications({ ...notifications, threshold: parseInt(e.target.value) })}
              />
            </div>

            <Button>Save Preferences</Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" /> Security Settings
            </CardTitle>
            <CardDescription>Manage security and access controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  value={security.currentPassword}
                  onChange={e => setSecurity({ ...security, currentPassword: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={security.newPassword}
                  onChange={e => setSecurity({ ...security, newPassword: e.target.value })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch
                checked={security.twoFA}
                onCheckedChange={checked => setSecurity({ ...security, twoFA: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Session Timeout (minutes)</Label>
              </div>
              <Switch
                checked={security.sessionTimeout === 30}
                onCheckedChange={checked => setSecurity({ ...security, sessionTimeout: checked ? 30 : 15 })}
              />
            </div>

            <Button>Update Security Settings</Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
