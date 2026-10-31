import { prisma } from "@/lib/prisma";
import { comparePassword } from "@/lib/auth";
import { signToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
      const { email, password } = await req.json();
          if (!email || !password) {
                return NextResponse.json({ error: "Email and password required" }, { status: 400 });
                    }
                        
                            const user = await prisma.user.findUnique({
                                  where: { email },
                                      });
                                          
                                              if (!user || !user.password) {
                                                    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
                                                        }
                                                            
                                                                const valid = await comparePassword(password, user.password);
                                                                    if (!valid) {
                                                                          return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
                                                                              }
                                                                                  
                                                                                      // Include role in token and response
                                                                                          const token = await signToken({ 
                                                                                                id: user.id, 
                                                                                                      email: user.email, 
                                                                                                            role: user.role 
                                                                                                                });
                                                                                                                    
                                                                                                                        return NextResponse.json({ 
                                                                                                                              token, 
                                                                                                                                    user: { 
                                                                                                                                            id: user.id, 
                                                                                                                                                    email: user.email, 
                                                                                                                                                            role: user.role  // THIS WAS MISSING BEFORE!
                                                                                                                                                                  } 
                                                                                                                                                                      });
                                                                                                                                                                        } catch (e: any) {
                                                                                                                                                                            return NextResponse.json({ error: e.message }, { status: 500 });
                                                                                                                                                                              }
                                                                                                                                                                              }
