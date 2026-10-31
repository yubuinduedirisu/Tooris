import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
      const { email, password } = await req.json();
          
              if (!email || !password) {
                    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
                        }

                            const user = await prisma.user.findUnique({ where: { email } });
                                
                                    if (!user) {
                                          return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
                                              }

                                                  const isValid = await comparePassword(password, user.password);
                                                      
                                                          if (!isValid) {
                                                                return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
                                                                    }

                                                                        const token = await signToken({ 
                                                                              id: user.id, 
                                                                                    email: user.email, 
                                                                                          role: user.role,
                                                                                                institutionId: user.institutionId 
                                                                                                    });

                                                                                                        const response = NextResponse.json({
                                                                                                              success: true,
                                                                                                                    token,
                                                                                                                          user: {
                                                                                                                                  id: user.id,
                                                                                                                                          email: user.email,
                                                                                                                                                  role: user.role,
                                                                                                                                                          institutionId: user.institutionId,
                                                                                                                                                                  fullName: user.fullName
                                                                                                                                                                        }
                                                                                                                                                                            });

                                                                                                                                                                                response.cookies.set('token', token, {
                                                                                                                                                                                      httpOnly: true,
                                                                                                                                                                                            secure: true,
                                                                                                                                                                                                  sameSite: 'lax',
                                                                                                                                                                                                        maxAge: 60 * 60 * 24 * 7,
                                                                                                                                                                                                              path: '/'
                                                                                                                                                                                                                  });

                                                                                                                                                                                                                      return response;
                                                                                                                                                                                                                          
                                                                                                                                                                                                                            } catch (error) {
                                                                                                                                                                                                                                console.error(error);
                                                                                                                                                                                                                                    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                      }