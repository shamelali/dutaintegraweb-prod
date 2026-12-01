"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  Badge,
  Input,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Checkbox,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui"

export function ComponentsShowcasePage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="landing-container py-8 sm:py-12 lg:py-16">
        <section className="mb-16">
          <div className="space-y-3 mb-8">
            <h1 className="text-3xl font-heading font-bold tracking-tight">Component Library</h1>
            <p className="text-muted-foreground text-lg">
              Redesigned UI components built on shadcn/ui + Radix UI, following
              the Duta Integra design system (glassmorphism, navy + electric
              cyan brand, orange CTA accent).
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-6 mb-16">
            <h2 className="text-2xl font-heading font-bold">Buttons</h2>
            <p className="text-muted-foreground max-w-2xl">
              All variants respect design-system tokens and WCAG 4.5:1 contrast
              for interactive text.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="default">Default</Button>
              <Button variant="cta">CTA (Orange)</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
              <Button variant="glass">Glass (Light)</Button>
              <Button variant="glass-dark">Glass (Dark)</Button>
              <Button variant="electric">Electric</Button>
              <Button variant="navy">Navy</Button>
              <Button variant="default" size="sm">Small</Button>
              <Button variant="default" size="lg">Large</Button>
              <Button variant="default" disabled>Disabled</Button>
            </div>
          </div>

          {/* Dialog */}
          <div className="space-y-6 mb-16">
            <h2 className="text-2xl font-heading font-bold">Dialog</h2>
            <p className="text-muted-foreground max-w-2xl">
              Glassmorphism backdrop overlay with backdrop-blur, accessible
              focus trap, and Escape-to-close.
            </p>
            <div className="flex gap-3">
              <Button variant="cta" onClick={() => setOpen(true)}>
                Open Dialog
              </Button>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm Action</DialogTitle>
                  <DialogDescription>
                    This will permanently delete the selected record. This
                    action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" onClick={() => setOpen(false)}>
                    Delete
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Form */}
          <div className="space-y-6 mb-16">
            <h2 className="text-2xl font-heading font-bold">Form</h2>
            <p className="text-muted-foreground max-w-2xl">
              Inline validation, error messages with role="alert", and proper
              aria-describedby associations.
            </p>
            <Form {...useForm()}>
              <form className="space-y-4 max-w-md">
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Jane Doe" />
                  </FormControl>
                  <FormDescription>Enter your full legal name.</FormDescription>
                </FormItem>
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="jane@example.com" />
                  </FormControl>
                  <FormMessage>Please enter a valid email address.</FormMessage>
                </FormItem>
                <FormItem>
                  <FormLabel>Service Interest</FormLabel>
                  <FormControl>
                    <SelectTrigger defaultValue="ai-development" className="w-[200px]">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ai-development">AI Development</SelectItem>
                      <SelectItem value="managed-it">Managed IT Services</SelectItem>
                      <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                    </SelectContent>
                  </FormControl>
                </FormItem>
                <FormItem>
                  <FormLabel>
                    <Checkbox /> I agree to the terms of service
                  </FormLabel>
                  <FormMessage>You must agree to continue.</FormMessage>
                </FormItem>
                <Button type="submit" variant="cta" className="w-full">
                  Submit Enquiry
                </Button>
              </form>
            </Form>
          </div>

          {/* Table */}
          <div className="space-y-6 mb-16">
            <h2 className="text-2xl font-heading font-bold">Table</h2>
            <p className="text-muted-foreground max-w-2xl">
              Glassmorphism surface, hover states, striped rows, and an
              action-cell pattern for operations.
            </p>
            <div className="rounded-xl border border-border bg-card">
              <Table>
                <TableCaption>Recent enquiries</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Jane Doe</TableCell>
                    <TableCell>Acme Sdn Bhd</TableCell>
                    <TableCell>AI Development</TableCell>
                    <TableCell>
                      <Badge variant="default">New</Badge>
                    </TableCell>
                    <TableCell className="text-right">2 hours ago</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Ahmed Rahman</TableCell>
                    <TableCell>TechFlow Sdn Bhd</TableCell>
                    <TableCell>Managed IT</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Contacted</Badge>
                    </TableCell>
                    <TableCell className="text-right">5 hours ago</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Siti Nurhaliza</TableCell>
                    <TableCell>GreenTech Solutions</TableCell>
                    <TableCell>Cybersecurity</TableCell>
                    <TableCell>
                      <Badge variant="outline">Reviewing</Badge>
                    </TableCell>
                    <TableCell className="text-right">1 day ago</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Badges */}
          <div className="space-y-6 mb-16">
            <h2 className="text-2xl font-heading font-bold">Badges</h2>
            <p className="text-muted-foreground max-w-2xl">
              Status indicators with consistent sizing and color tokens.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="electric">Electric</Badge>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold">Cards</h2>
            <p className="text-muted-foreground max-w-2xl">
              Elevated surfaces with subtle borders and hover lift.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="glass-light">
                <CardHeader>
                  <CardTitle>AI Development</CardTitle>
                  <CardDescription>Custom AI agents and automation</CardDescription>
                </CardHeader>
                <CardContent>
                  Build intelligent workflows with retrieval-augmented generation,
                  multi-step agents, and model routing.
                </CardContent>
                <CardFooter>
                  <Button variant="cta" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
              <Card className="glass-light">
                <CardHeader>
                  <CardTitle>Managed IT</CardTitle>
                  <CardDescription>Proactive infrastructure management</CardDescription>
                </CardHeader>
                <CardContent>
                  24/7 monitoring, patch management, and helpdesk support for
                  Malaysian SMEs.
                </CardContent>
                <CardFooter>
                  <Button variant="cta" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
              <Card className="glass-light">
                <CardHeader>
                  <CardTitle>Cybersecurity</CardTitle>
                  <CardDescription>Threat detection and compliance</CardDescription>
                </CardHeader>
                <CardContent>
                  SOC services, penetration testing, and PDPA compliance audits.
                </CardContent>
                <CardFooter>
                  <Button variant="cta" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
