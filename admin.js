import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const $ = id => document.getElementById(id);
const loginPanel = $("loginPanel"), dashboard = $("dashboard");
let supabase = null;

function status(id, message, isError=false) {
  $(id).textContent = message;
  $(id).style.color = isError ? "#e08d7c" : "#c9a96e";
}
function configured() {
  return SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("YOUR_");
}
function showDashboard(show) {
  loginPanel.classList.toggle("hidden", show);
  dashboard.classList.toggle("hidden", !show);
}
async function checkSession() {
  if (!configured()) {
    status("loginStatus", "First connect Supabase by following README.md and editing config.js.", true);
    return;
  }
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const {data:{session}} = await supabase.auth.getSession();
  if (session) {
    const {data:admin,error} = await supabase.from("admin_users").select("user_id").eq("user_id", session.user.id).maybeSingle();
    if (admin && !error) { showDashboard(true); await loadAdminProjects(); }
    else { await supabase.auth.signOut(); status("loginStatus","This account is not authorized as an administrator.",true); }
  }
}
$("loginButton").addEventListener("click", async () => {
  if (!configured()) return status("loginStatus","Supabase is not configured yet. See README.md.",true);
  if (!supabase) supabase = createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  status("loginStatus","Signing in…");
  const {data,error} = await supabase.auth.signInWithPassword({email:$("loginEmail").value.trim(),password:$("loginPassword").value});
  if (error) return status("loginStatus",error.message,true);
  const {data:admin,error:adminError} = await supabase.from("admin_users").select("user_id").eq("user_id",data.user.id).maybeSingle();
  if (!admin || adminError) {
    await supabase.auth.signOut();
    return status("loginStatus","Signed in, but this account is not on the admin allow-list.",true);
  }
  showDashboard(true); await loadAdminProjects();
});
$("logoutButton").addEventListener("click", async()=>{await supabase.auth.signOut();showDashboard(false);status("loginStatus","You have signed out.");});
function resetForm(){$("projectForm").reset();$("projectId").value="";$("sortOrder").value="0";$("published").checked=true;$("saveButton").textContent="Save project";}
$("resetButton").addEventListener("click",resetForm);

$("projectForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!supabase)return;
  const id=$("projectId").value;
  const payload={
    title:$("title").value.trim(),title_ar:$("titleAr").value.trim(),
    category:$("category").value,media_type:$("mediaType").value,
    media_url:$("mediaUrl").value.trim(),cover_url:$("coverUrl").value.trim(),
    description:$("description").value.trim(),description_ar:$("descriptionAr").value.trim(),
    sort_order:Number($("sortOrder").value)||0,published:$("published").checked
  };
  status("formStatus","Saving…");
  const result=id?await supabase.from("projects").update(payload).eq("id",id):await supabase.from("projects").insert(payload);
  if(result.error)return status("formStatus",result.error.message,true);
  status("formStatus","Project saved successfully.");
  resetForm();await loadAdminProjects();
});
async function loadAdminProjects(){
  const {data,error}=await supabase.from("projects").select("*").order("sort_order").order("created_at",{ascending:false});
  if(error){$("adminProjectList").textContent=error.message;return;}
  if(!data.length){$("adminProjectList").textContent="No projects yet. Add your first project above.";return;}
  $("adminProjectList").innerHTML=data.map(p=>`<div class="admin-row"><div><strong>${safe(p.title)}</strong><small>${safe(p.category)} · ${p.published?"Published":"Draft"}</small></div><div class="admin-actions"><button class="admin-button secondary" data-edit="${p.id}">Edit</button><button class="admin-button danger" data-delete="${p.id}">Delete</button></div></div>`).join("");
  $("adminProjectList").querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editProject(data.find(p=>String(p.id)===b.dataset.edit))));
  $("adminProjectList").querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteProject(b.dataset.delete)));
}
function safe(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function editProject(p){
  $("projectId").value=p.id;$("title").value=p.title||"";$("titleAr").value=p.title_ar||"";
  $("category").value=p.category;$("mediaType").value=p.media_type;$("mediaUrl").value=p.media_url||"";
  $("coverUrl").value=p.cover_url||"";$("description").value=p.description||"";$("descriptionAr").value=p.description_ar||"";
  $("sortOrder").value=p.sort_order||0;$("published").checked=!!p.published;$("saveButton").textContent="Update project";
  window.scrollTo({top:0,behavior:"smooth"});
}
async function deleteProject(id){
  if(!confirm("Delete this project permanently?"))return;
  const {error}=await supabase.from("projects").delete().eq("id",id);
  if(error)status("formStatus",error.message,true);else status("formStatus","Project deleted.");
  await loadAdminProjects();
}
checkSession();
