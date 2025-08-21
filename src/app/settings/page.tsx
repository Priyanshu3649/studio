
import { AppShell } from '@/components/app-shell';
import { SettingsForm } from '@/components/settings-form';
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>
                Manage your account and preferences.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingsForm />
            </CardContent>
          </Card>
        </main>
      </div>
    </AppShell>
  );
}
