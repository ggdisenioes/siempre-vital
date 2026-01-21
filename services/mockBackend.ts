import { MOCK_CONTENT, MOCK_USERS, CATEGORIES } from '../constants';
import { User, ContentItem, AuditLog, Role, SubscriptionStatus } from '../types';

// In-Memory Database Simulation
let usersDB = [...MOCK_USERS];
let contentDB = [...MOCK_CONTENT];
let auditLogDB: AuditLog[] = [];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class BackendService {
  private currentUser: User | null = null;

  // --- Auth & Session ---
  async login(email: string): Promise<User> {
    await delay(500);
    const user = usersDB.find(u => u.email === email);
    if (!user) throw new Error('Usuario no encontrado');
    this.currentUser = user;
    this.logAudit(user.id, 'LOGIN', 'User logged in');
    return user;
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  // --- Content Management (RBAC Enforced) ---
  
  async getPublicCatalog() {
    await delay(300);
    // Returns only public metadata
    return contentDB.filter(c => c.publishedAt);
  }

  async getContentDetail(slug: string) {
    await delay(200);
    const content = contentDB.find(c => c.slug === slug);
    if (!content) throw new Error('Contenido no encontrado');
    return content;
  }

  // CRITICAL: Secure Viewer Access
  async getContentPages(contentId: string, page: number): Promise<string> {
    await delay(300);
    
    // 1. Validate content exists
    const content = contentDB.find(c => c.id === contentId);
    if (!content) throw new Error('Content not found');

    // 2. RBAC & Subscription Check
    const user = this.currentUser;
    const isSubscribed = user && user.subscriptionStatus === 'ACTIVE';
    const isInternal = user && (user.role === 'ADMIN' || user.role === 'MANAGER');

    // 3. Access Logic
    if (page <= 5) {
      // Public Preview (Allowed for everyone)
      // In real app: return presigned URL for preview image
      return `https://picsum.photos/seed/${contentId}_${page}/800/1100`; 
    }

    if (!user) {
      throw new Error('Unauthorized: Please login');
    }

    if (!isSubscribed && !isInternal) {
      this.logAudit(user.id, 'ACCESS_DENIED', `Attempted to access page ${page} of ${contentId}`);
      throw new Error('Subscription required for full access');
    }

    // 4. Full Access (Subscribed or Internal)
    this.logAudit(user.id, 'READ_FULL', `Reading page ${page} of ${contentId}`);
    // In real app: return short-lived signed URL for private bucket
    return `https://picsum.photos/seed/${contentId}_${page}/800/1100?secure=true`;
  }

  // --- Admin/Manager Functions ---

  async createContent(content: ContentItem) {
    if (!this.currentUser || !['ADMIN', 'MANAGER'].includes(this.currentUser.role)) {
      throw new Error('Forbidden');
    }
    contentDB.push(content);
    this.logAudit(this.currentUser.id, 'CREATE_CONTENT', `Created ${content.title}`);
  }

  async deleteContent(id: string) {
    if (!this.currentUser || this.currentUser.role !== 'ADMIN') {
      throw new Error('Forbidden: Only Admins can delete');
    }
    contentDB = contentDB.filter(c => c.id !== id);
    this.logAudit(this.currentUser.id, 'DELETE_CONTENT', `Deleted ID ${id}`);
  }

  async getUsers() {
    if (!this.currentUser || this.currentUser.role !== 'ADMIN') throw new Error('Forbidden');
    return usersDB;
  }

  async getAuditLogs() {
     if (!this.currentUser || this.currentUser.role !== 'ADMIN') throw new Error('Forbidden');
     return auditLogDB.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // --- Hotmart Webhook Simulation ---
  
  async simulateHotmartWebhook(email: string, event: 'APPROVED' | 'CANCELED' | 'REFUNDED') {
    // This mocks the endpoint that Hotmart would call
    console.log(`[WEBHOOK] Received ${event} for ${email}`);
    
    let user = usersDB.find(u => u.email === email);
    
    if (!user) {
      // Create user if new (Simulated)
      if (event === 'APPROVED') {
        const newUser: User = {
          id: `u${Date.now()}`,
          email,
          name: 'Nuevo Usuario',
          role: 'CLIENT',
          subscriptionStatus: 'ACTIVE',
          nextChargeDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0]
        };
        usersDB.push(newUser);
        this.logAudit('HOTMART', 'SUB_CREATED', `New sub for ${email}`);
        return newUser;
      }
      return null;
    }

    // Update existing user status
    if (event === 'APPROVED') {
      user.subscriptionStatus = 'ACTIVE';
      user.nextChargeDate = new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0];
      this.logAudit('HOTMART', 'SUB_RENEWED', `Renewed for ${email}`);
    } else {
      user.subscriptionStatus = 'SUSPENDED';
      user.nextChargeDate = undefined;
      this.logAudit('HOTMART', 'SUB_CANCELLED', `Access cut for ${email}`);
    }
    
    // Update DB ref
    usersDB = usersDB.map(u => u.id === user!.id ? user! : u);
    return user;
  }

  private logAudit(actorId: string, action: string, details: string) {
    auditLogDB.push({
      id: Math.random().toString(36).substr(2, 9),
      actorEmail: usersDB.find(u => u.id === actorId)?.email || 'SYSTEM',
      action,
      details,
      timestamp: new Date().toISOString()
    });
  }
}

export const backend = new BackendService();