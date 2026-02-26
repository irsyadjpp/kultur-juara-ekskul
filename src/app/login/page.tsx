
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { KeyRound, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { loginByCode, unifiedGoogleLogin } from "../actions";

// Re-using the same submit button
function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button
            type="submit"
            className="w-full h-16 text-xl font-black rounded-2xl bg-destructive text-destructive-foreground hover-glow-sport shadow-m3-3 transition-all active:scale-95 uppercase tracking-tight"
            disabled={pending}
        >
            {pending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "MASUK SEKARANG"}
        </Button>
    );
}

export default function UnifiedLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    const [state, formAction] = useActionState(loginByCode, { success: false, message: '' });

    // PIN Logic
    const [pin, setPin] = useState("");
    const formRef = useRef<HTMLFormElement>(null);

    const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^\d+$/.test(value)) {
            if (value.length <= 6) {
                setPin(value);
                if (value.length === 6) {
                    formRef.current?.requestSubmit();
                }
            }
        }
    };

    useEffect(() => {
        if (state.message && !state.success) {
            toast({ title: "Gagal", description: state.message, variant: "destructive" });
        }
    }, [state, toast]);

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        try {
            const { initializeFirebase } = await import('@/firebase');
            const { auth } = initializeFirebase();
            const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');

            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            const userData = {
                email: user.email!,
                name: user.displayName || 'Pengguna Tanpa Nama',
                avatar: user.photoURL || '',
                uid: user.uid
            };

            const res = await unifiedGoogleLogin(userData);

            if (res.success) {
                toast({ title: "Google Login Berhasil", description: "Selamat datang!", className: "bg-green-600 text-white" });
                window.location.assign(res.redirectUrl || '/admin/dashboard');
            } else {
                setIsGoogleLoading(false);
                toast({ title: "Gagal", description: (res as any).message || "Gagal login dengan Google.", variant: "destructive" });
            }
        } catch (error: any) {
            setIsGoogleLoading(false);
            console.error("Google Login Error:", error);
            toast({ title: "Gagal Login", description: error.message || "Terjadi kesalahan saat login dengan Google.", variant: "destructive" });
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden font-body p-4 sm:p-8">

            {/* BACKGROUND ELEMENTS - Brand Identity Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vh] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

            <main className="w-full max-w-xl mx-auto z-10 animate-in fade-in zoom-in-95 duration-700">
                <div className="text-center mb-10">
                    <Link href="/" className="inline-block mb-8 group">
                        <div className="h-24 w-24 bg-card rounded-[2rem] flex items-center justify-center shadow-m3-3 border-4 border-primary/20 transition-transform group-hover:scale-110 group-hover:rotate-6">
                            <Image src="/images/logo.png" alt="Logo" width={60} height={60} />
                        </div>
                    </Link>
                    <h1 className="text-5xl font-black font-headline text-foreground uppercase tracking-tighter italic leading-none mb-3">
                        PORTAL <span className="bg-gradient-sport">AKSES.</span>
                    </h1>
                    <p className="text-muted-foreground font-medium text-lg uppercase tracking-widest opacity-70">Elevate Your Presence</p>
                </div>

                <div className="bg-card/80 backdrop-blur-xl border border-primary/10 rounded-[2.5rem] shadow-m3-3 p-8 sm:p-12">
                    <Tabs defaultValue="google" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 bg-secondary/30 backdrop-blur-md p-2 rounded-2xl h-auto mb-10 border border-primary/10">
                            <TabsTrigger value="google" className="h-12 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-m3-1 font-black uppercase text-xs tracking-widest text-secondary-foreground/70 data-[state=active]:text-foreground transition-all">AKUN GOOGLE</TabsTrigger>
                            <TabsTrigger value="pin" className="h-12 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-m3-1 font-black uppercase text-xs tracking-widest text-secondary-foreground/70 data-[state=active]:text-foreground transition-all">KODE PIN</TabsTrigger>
                        </TabsList>

                        <TabsContent value="google" className="mt-0">
                            <div className="text-center">
                                <p className="text-base text-muted-foreground mb-10 font-medium leading-relaxed">
                                    Login otomatis sebagai Pelatih atau Admin menggunakan kredensial Google yang sah dan terdaftar.
                                </p>
                                <button
                                    onClick={handleGoogleLogin}
                                    disabled={isGoogleLoading}
                                    className="group w-full h-16 bg-foreground text-background rounded-2xl flex items-center justify-center gap-4 transition-all active:scale-95 hover:bg-zinc-800 disabled:opacity-70 font-black text-lg shadow-m3-2 hover-glow-sport"
                                >
                                    {isGoogleLoading ? (
                                        <Loader2 className="w-6 h-6 animate-spin text-accent" />
                                    ) : (
                                        <>
                                            <div className="p-1.5 bg-white rounded-lg">
                                                <svg className="w-6 h-6" viewBox="0 0 24 24">
                                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                                </svg>
                                            </div>
                                            <span className="uppercase tracking-tight">MASUK DENGAN GOOGLE</span>
                                        </>
                                    )}
                                </button>
                                <p className="mt-8 text-xs font-bold text-muted-foreground/50 tracking-widest uppercase">Secured by Firebase Auth</p>
                            </div>
                        </TabsContent>

                        <TabsContent value="pin" className="mt-0">
                            <form ref={formRef} action={formAction} className="space-y-10">
                                <div className="space-y-6 text-center">
                                    <Label htmlFor="pin-input" className="text-sm font-black uppercase text-primary tracking-[0.2em] flex items-center justify-center gap-2">
                                        <KeyRound className="w-5 h-5 text-accent" /> KODE AKSES STAF
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            name="code"
                                            id="pin-input"
                                            type="password"
                                            inputMode="numeric"
                                            pattern="[0-9]*"
                                            maxLength={6}
                                            value={pin}
                                            onChange={handlePinChange}
                                            placeholder="••••••"
                                            className="text-center text-6xl tracking-[0.5em] bg-background border-4 border-primary/20 text-foreground h-28 rounded-3xl focus:border-accent focus:ring-0 font-mono placeholder:text-muted-foreground/20 shadow-inner"
                                            required
                                            autoFocus
                                        />
                                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-[10px] font-black rounded-full shadow-m3-1 uppercase">6-Digit Secure PIN</div>
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <SubmitButton />
                                </div>
                            </form>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    );
}
