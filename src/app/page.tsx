import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-10">
      <h1 className="text-4xl font-bold text-brand-900">InsightOS</h1>
      <p className="mt-2 text-muted-foreground">
        Component check (temporary page). Heading is Manrope, this text is
        Inter.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>New research study</CardTitle>
          <CardDescription>
            Sample form to check button and input styling.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Input placeholder="Study title" />
          <div className="flex gap-3">
            <Button>Create study</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}