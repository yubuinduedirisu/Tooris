export type ChatType = "dm"|"group"|"class"|"school";
export type Chat = { id: string; type: ChatType; members: string[]; schoolCode?: string; classId?: string; createdBy: string };
export function createChat(type: ChatType, members: string[], createdBy: string, schoolCode?: string, classId?: string): Chat | null {
  if(type==="dm" && members.length!==2) return null;
  return { id: "CHAT-"+Date.now(), type, members, schoolCode, classId, createdBy };
}
export function canJoinChat(chat: Chat, userId: string, userSchoolCode?: string): boolean {
  if(chat.members.includes(userId)) return true;
  if(chat.type==="school" && chat.schoolCode===userSchoolCode) return true;
  return false;
}
export function canSendMessage(chat: Chat, userId: string): boolean { return chat.members.includes(userId); }
export function canCreateGroup(role: string): boolean { return ["super","higher","admin","school-owner","teacher","student"].includes(role); }
