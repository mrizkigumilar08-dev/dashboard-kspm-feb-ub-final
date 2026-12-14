
/* === People Management: fitur tambahan. Tidak mengubah kode yang ada; hanya membungkus renderDept. === */
(function(){
let curC='PM';
const _B=[],_T=[];
const A={"people":[],"prh":{"people":[{"s":"assets/images/image-020.webp","l":67.676,"t":21.181,"w":21.694,"row":0},{"s":"assets/images/image-021.webp","l":58.636,"t":22.017,"w":20.926,"row":0},{"s":"assets/images/image-022.webp","l":46.174,"t":22.464,"w":19.978,"row":0},{"s":"assets/images/image-023.webp","l":11.134,"t":23.25,"w":20.85,"row":0},{"s":"assets/images/image-024.webp","l":23.798,"t":21.914,"w":20.011,"row":0},{"s":"assets/images/image-025.webp","l":35.095,"t":22.587,"w":18.699,"row":0},{"s":"assets/images/image-026.webp","l":73.612,"t":37.911,"w":22.494,"row":1},{"s":"assets/images/image-027.webp","l":64.408,"t":39.035,"w":20.713,"row":1},{"s":"assets/images/image-028.webp","l":3.755,"t":40.04,"w":23.746,"row":1},{"s":"assets/images/image-029.webp","l":13.429,"t":42.36,"w":23.362,"row":1},{"s":"assets/images/image-030.webp","l":20.358,"t":42.338,"w":24.975,"row":1},{"s":"assets/images/image-031.webp","l":55.597,"t":41.641,"w":22.733,"row":1},{"s":"assets/images/image-032.webp","l":28.845,"t":41.889,"w":23.677,"row":1},{"s":"assets/images/image-033.webp","l":46.117,"t":41.644,"w":23.209,"row":1},{"s":"assets/images/image-034.webp","l":38.822,"t":39.077,"w":22.182,"row":1}],"city":"assets/images/image-035.webp","fl":{"a":{"s":"assets/images/image-036.webp","l":77.214,"t":-21.711,"w":36.208},"b":{"s":"assets/images/image-037.webp","l":-23.81,"t":50.751,"w":47.639}},"bg":"assets/images/image-038.webp","gA":{"s":"assets/images/image-039.png","t":62.963,"h":37.037},"gB":{"s":"assets/images/image-040.png","t":67.16,"h":32.84},"lg":[{"s":"assets/images/image-041.png","l":42.646,"t":2.661,"h":5.152},{"s":"assets/images/image-042.png","l":47.376,"t":2.36,"h":4.256}]},"city":"assets/images/image-043.webp","flower":"assets/images/image-044.webp","idx":"assets/images/image-045.webp","kspm":"assets/images/image-046.webp","big":["assets/images/image-047.webp","assets/images/image-048.webp","assets/images/image-049.webp","assets/images/image-050.webp","assets/images/image-051.webp","assets/images/image-052.webp","assets/images/image-053.webp","assets/images/image-054.webp","assets/images/image-055.webp","assets/images/image-056.webp","assets/images/image-057.webp","assets/images/image-058.webp","assets/images/image-059.webp","assets/images/image-060.webp","assets/images/image-061.webp","assets/images/image-062.webp","assets/images/image-063.webp","assets/images/image-064.webp","assets/images/image-065.webp","assets/images/image-066.webp","assets/images/image-067.webp","assets/images/image-068.webp","assets/images/image-069.webp","assets/images/image-070.webp","assets/images/image-071.webp","assets/images/image-072.webp","assets/images/image-073.webp","assets/images/image-074.webp","assets/images/image-075.webp","assets/images/image-076.webp","assets/images/image-077.webp","assets/images/image-078.webp","assets/images/image-079.webp","assets/images/image-080.webp","assets/images/image-081.webp","assets/images/image-082.webp","assets/images/image-083.webp"],"th":["assets/images/image-084.webp","assets/images/image-085.webp","assets/images/image-086.webp","assets/images/image-087.webp","assets/images/image-088.webp","assets/images/image-089.webp","assets/images/image-090.webp","assets/images/image-091.webp","assets/images/image-092.webp","assets/images/image-093.webp","assets/images/image-094.webp","assets/images/image-095.webp","assets/images/image-096.webp","assets/images/image-097.webp","assets/images/image-098.webp","assets/images/image-099.webp","assets/images/image-100.webp","assets/images/image-101.webp","assets/images/image-102.webp","assets/images/image-103.webp","assets/images/image-104.webp","assets/images/image-105.webp","assets/images/image-106.webp","assets/images/image-107.webp","assets/images/image-108.webp","assets/images/image-109.webp","assets/images/image-110.webp","assets/images/image-111.webp","assets/images/image-112.webp","assets/images/image-113.webp","assets/images/image-114.webp","assets/images/image-115.webp","assets/images/image-116.webp","assets/images/image-117.webp","assets/images/image-118.webp","assets/images/image-119.webp"]};
const PARTS=['Cover Evaluation Report'];
const T=["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Profil Proker 7", "Evaluations: CIPP 7", "Recommendations: KISS 7", "Profil Proker 8", "Evaluations: CIPP 8", "Recommendations: KISS 8", "Profil Proker 9", "Evaluations: CIPP 9", "Recommendations: KISS 9", "Profil Proker 10", "Evaluations: CIPP 10", "Recommendations: KISS 10", "Profil Proker 11", "Evaluations: CIPP 11", "Recommendations: KISS 11", "Thank You"];
const AC=["#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=T.length,STEP=360/N,TILT=-14,ELEV=40,TURN=40,YAW=32,CTL=112;  /* ELEV: bukaan elips orbit; TURN: kemiringan diagonal orbit (/); YAW: putaran kartu mengikuti lintasan */
let inst=null;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* Evaluation Report WM: 22 halaman dari PDF terbaru (hanya dipakai saat departemen WM) */
const _A0=A,_T0=T,_AC0=AC,WMD={big:["assets/images/image-120.webp", "assets/images/image-121.webp", "assets/images/image-122.webp", "assets/images/image-123.webp", "assets/images/image-124.webp", "assets/images/image-125.webp", "assets/images/image-126.webp", "assets/images/image-127.webp", "assets/images/image-128.webp", "assets/images/image-129.webp", "assets/images/image-130.webp", "assets/images/image-131.webp", "assets/images/image-132.webp", "assets/images/image-133.webp", "assets/images/image-134.webp", "assets/images/image-135.webp", "assets/images/image-136.webp", "assets/images/image-137.webp", "assets/images/image-138.webp", "assets/images/image-139.webp", "assets/images/image-140.webp", "assets/images/image-141.webp"],th:["assets/images/image-142.webp", "assets/images/image-143.webp", "assets/images/image-144.webp", "assets/images/image-145.webp", "assets/images/image-146.webp", "assets/images/image-147.webp", "assets/images/image-148.webp", "assets/images/image-149.webp", "assets/images/image-150.webp", "assets/images/image-151.webp", "assets/images/image-152.webp", "assets/images/image-153.webp", "assets/images/image-154.webp", "assets/images/image-155.webp", "assets/images/image-156.webp", "assets/images/image-157.webp", "assets/images/image-158.webp", "assets/images/image-159.webp", "assets/images/image-160.webp", "assets/images/image-161.webp", "assets/images/image-162.webp"],T:["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Thank You"],AC:["#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"]},
/* Evaluation Report PDI: 22 halaman dari PDF terbaru (hanya dipakai saat departemen PDI) */
PDID={big:["assets/images/image-163.webp", "assets/images/image-164.webp", "assets/images/image-165.webp", "assets/images/image-166.webp", "assets/images/image-167.webp", "assets/images/image-168.webp", "assets/images/image-169.webp", "assets/images/image-170.webp", "assets/images/image-171.webp", "assets/images/image-172.webp", "assets/images/image-173.webp", "assets/images/image-174.webp", "assets/images/image-175.webp", "assets/images/image-176.webp", "assets/images/image-177.webp", "assets/images/image-178.webp", "assets/images/image-179.webp", "assets/images/image-180.webp", "assets/images/image-181.webp", "assets/images/image-182.webp", "assets/images/image-183.webp", "assets/images/image-141.webp"],th:["assets/images/image-184.webp", "assets/images/image-185.webp", "assets/images/image-186.webp", "assets/images/image-187.webp", "assets/images/image-188.webp", "assets/images/image-189.webp", "assets/images/image-190.webp", "assets/images/image-191.webp", "assets/images/image-192.webp", "assets/images/image-193.webp", "assets/images/image-194.webp", "assets/images/image-195.webp", "assets/images/image-196.webp", "assets/images/image-197.webp", "assets/images/image-198.webp", "assets/images/image-199.webp", "assets/images/image-200.webp", "assets/images/image-201.webp", "assets/images/image-202.webp", "assets/images/image-203.webp", "assets/images/image-162.webp"],T:["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Thank You"],AC:["#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"]},
/* Evaluation Report CM: 25 halaman dari PDF terbaru (hanya dipakai saat departemen CM) */
CMD={big:["assets/images/image-204.webp", "assets/images/image-205.webp", "assets/images/image-206.webp", "assets/images/image-207.webp", "assets/images/image-208.webp", "assets/images/image-209.webp", "assets/images/image-210.webp", "assets/images/image-211.webp", "assets/images/image-212.webp", "assets/images/image-213.webp", "assets/images/image-214.webp", "assets/images/image-215.webp", "assets/images/image-216.webp", "assets/images/image-217.webp", "assets/images/image-218.webp", "assets/images/image-219.webp", "assets/images/image-220.webp", "assets/images/image-221.webp", "assets/images/image-222.webp", "assets/images/image-223.webp", "assets/images/image-224.webp", "assets/images/image-225.webp", "assets/images/image-226.webp", "assets/images/image-227.webp", "assets/images/image-141.webp"],th:["assets/images/image-228.webp", "assets/images/image-229.webp", "assets/images/image-230.webp", "assets/images/image-231.webp", "assets/images/image-232.webp", "assets/images/image-233.webp", "assets/images/image-234.webp", "assets/images/image-235.webp", "assets/images/image-236.webp", "assets/images/image-237.webp", "assets/images/image-238.webp", "assets/images/image-239.webp", "assets/images/image-240.webp", "assets/images/image-241.webp", "assets/images/image-242.webp", "assets/images/image-243.webp", "assets/images/image-244.webp", "assets/images/image-245.webp", "assets/images/image-246.webp", "assets/images/image-247.webp", "assets/images/image-248.webp", "assets/images/image-249.webp", "assets/images/image-250.webp", "assets/images/image-162.webp"],T:["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Profil Proker 7", "Evaluations: CIPP 7", "Recommendations: KISS 7", "Thank You"],AC:["#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"]},
/* Evaluation Report ER: 34 halaman dari PDF terbaru (hanya dipakai saat departemen ER) */
ERD={big:["assets/images/image-251.webp", "assets/images/image-252.webp", "assets/images/image-253.webp", "assets/images/image-254.webp", "assets/images/image-255.webp", "assets/images/image-256.webp", "assets/images/image-257.webp", "assets/images/image-258.webp", "assets/images/image-259.webp", "assets/images/image-260.webp", "assets/images/image-261.webp", "assets/images/image-262.webp", "assets/images/image-263.webp", "assets/images/image-264.webp", "assets/images/image-265.webp", "assets/images/image-266.webp", "assets/images/image-267.webp", "assets/images/image-268.webp", "assets/images/image-269.webp", "assets/images/image-270.webp", "assets/images/image-271.webp", "assets/images/image-272.webp", "assets/images/image-273.webp", "assets/images/image-274.webp", "assets/images/image-275.webp", "assets/images/image-276.webp", "assets/images/image-277.webp", "assets/images/image-278.webp", "assets/images/image-279.webp", "assets/images/image-280.webp", "assets/images/image-281.webp", "assets/images/image-282.webp", "assets/images/image-283.webp", "assets/images/image-141.webp"],th:["assets/images/image-284.webp", "assets/images/image-285.webp", "assets/images/image-286.webp", "assets/images/image-287.webp", "assets/images/image-288.webp", "assets/images/image-289.webp", "assets/images/image-290.webp", "assets/images/image-291.webp", "assets/images/image-292.webp", "assets/images/image-293.webp", "assets/images/image-294.webp", "assets/images/image-295.webp", "assets/images/image-296.webp", "assets/images/image-297.webp", "assets/images/image-298.webp", "assets/images/image-299.webp", "assets/images/image-300.webp", "assets/images/image-301.webp", "assets/images/image-302.webp", "assets/images/image-303.webp", "assets/images/image-304.webp", "assets/images/image-305.webp", "assets/images/image-306.webp", "assets/images/image-307.webp", "assets/images/image-308.webp", "assets/images/image-309.webp", "assets/images/image-310.webp", "assets/images/image-311.webp", "assets/images/image-312.webp", "assets/images/image-313.webp", "assets/images/image-314.webp", "assets/images/image-315.webp", "assets/images/image-162.webp"],T:["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Profil Proker 7", "Evaluations: CIPP 7", "Recommendations: KISS 7", "Profil Proker 8", "Evaluations: CIPP 8", "Recommendations: KISS 8", "Profil Proker 9", "Evaluations: CIPP 9", "Recommendations: KISS 9", "Profil Proker 10", "Evaluations: CIPP 10", "Recommendations: KISS 10", "Thank You"],AC:["#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"]},
/* Evaluation Report PR: 25 halaman dari PDF terbaru (hanya dipakai saat departemen PR) */
PRD={big:["assets/images/image-316.webp", "assets/images/image-317.webp", "assets/images/image-318.webp", "assets/images/image-319.webp", "assets/images/image-320.webp", "assets/images/image-321.webp", "assets/images/image-322.webp", "assets/images/image-323.webp", "assets/images/image-324.webp", "assets/images/image-325.webp", "assets/images/image-326.webp", "assets/images/image-327.webp", "assets/images/image-328.webp", "assets/images/image-329.webp", "assets/images/image-330.webp", "assets/images/image-331.webp", "assets/images/image-332.webp", "assets/images/image-333.webp", "assets/images/image-334.webp", "assets/images/image-335.webp", "assets/images/image-336.webp", "assets/images/image-337.webp", "assets/images/image-338.webp", "assets/images/image-339.webp", "assets/images/image-141.webp"],th:["assets/images/image-340.webp", "assets/images/image-341.webp", "assets/images/image-342.webp", "assets/images/image-343.webp", "assets/images/image-344.webp", "assets/images/image-345.webp", "assets/images/image-346.webp", "assets/images/image-347.webp", "assets/images/image-348.webp", "assets/images/image-349.webp", "assets/images/image-350.webp", "assets/images/image-351.webp", "assets/images/image-352.webp", "assets/images/image-353.webp", "assets/images/image-354.webp", "assets/images/image-355.webp", "assets/images/image-356.webp", "assets/images/image-357.webp", "assets/images/image-358.webp", "assets/images/image-359.webp", "assets/images/image-360.webp", "assets/images/image-361.webp", "assets/images/image-362.webp", "assets/images/image-162.webp"],T:["Department Overview", "Daftar Program Kerja", "Profil Proker 1", "Evaluations: CIPP 1", "Recommendations: KISS 1", "Profil Proker 2", "Evaluations: CIPP 2", "Recommendations: KISS 2", "Profil Proker 3", "Evaluations: CIPP 3", "Recommendations: KISS 3", "Profil Proker 4", "Evaluations: CIPP 4", "Recommendations: KISS 4", "Profil Proker 5", "Evaluations: CIPP 5", "Recommendations: KISS 5", "Profil Proker 6", "Evaluations: CIPP 6", "Recommendations: KISS 6", "Profil Proker 7", "Evaluations: CIPP 7", "Recommendations: KISS 7", "Thank You"],AC:["#FF8A2B", "#F5B84B", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#E8553D", "#FFB27A", "#E0657D", "#FF8A2B"]};
function mount(){
  const WMX=curC==='WM',PDX=curC==='PDI',XD=WMX?WMD:PDX?PDID:curC==='CM'?CMD:curC==='ER'?ERD:curC==='PR'?PRD:null,A=XD?Object.assign({},_A0,{big:XD.big,th:XD.th}):_A0,T=XD?XD.T:_T0,AC=XD?XD.AC:_AC0,N=T.length,STEP=360/N;
  if(inst){inst.destroy();inst=null}
  const dp=document.getElementById('dp'),bar=dp&&dp.querySelector('.dbar');
  if(!bar||dp.querySelector('.pmx'))return;
  const mk=(r)=>A.people.filter(p=>p.row===r).map((p,k)=>{const n=r*8+k;return `<span class="pp r${r}" style="left:${p.l}%;top:${p.t}%;width:${p.w}%;--du:${(6+(n*1.37)%4).toFixed(2)}s;--dl:${(-(n*.83)%6).toFixed(2)}s"><img src="${p.s}" alt="" decoding="async" style="transform:rotate(${p.r}deg)"></span>`}).join('');
  const cards=T.map((t,i)=>`<button class="pmc" type="button" style="--i:${i};--ac:${AC[i]}" aria-label="Buka dokumen: ${t}"><span class="f"><img src="${A.th[i]}" alt="" decoding="async" draggable="false"><span class="lb2"><small>Halaman ${i+2}</small>${t}</span><i class="dm"></i></span><span class="b" data-n="${String(i+1).padStart(2,'0')}"><i class="dm"></i></span></button>`).join('');
  bar.insertAdjacentHTML('afterend',`<section class="pmx" aria-label="People Management: dokumentasi dan Evaluation Report">
  <div class="pmh" data-pr role="img" aria-label="Foto bersama tim People Management KSPM FEB UB">
    <div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${A.city}" alt=""><i class="sweep"></i></div>
    <i class="glow"></i>
    <div class="ly" style="--k:6;--ks:.14"><div class="ttl">EVALUATION REPORT</div></div>
    <div class="ly" style="--k:12;--ks:.08">${mk(0)}</div>
    <div class="ly" style="--k:22;--ks:-.03">${mk(1)}</div>
    <i class="vg"></i>
    <div class="ly" style="--k:8;--ks:-.05"><div class="sub">People Management</div></div>
    <img class="fl a" src="${A.flower}" alt=""><img class="fl b" src="${A.flower}" alt="">
    <div class="lg"><img src="${A.idx}" alt=""><img src="${A.kspm}" alt=""></div>
  </div>
  <section class="pmr" data-pr aria-label="Evaluation Report">
    
    <div class="pmring" id="pmring" tabindex="0" aria-roledescription="carousel 3D" aria-label="Kartu dokumen Evaluation Report. Gunakan panah kiri dan kanan untuk memutar.">
      
      <span class="eyebrow pmey">People Management</span>
      <div class="pmscene"><div class="pmtrack"><i class="pmbase"></i>${cards}<div class="pmrh"><div class="pmt" role="heading" aria-level="2"><span class="w1">Evaluation</span> <span class="w2">Report</span></div></div></div></div>
      <p class="pmpa">Kumpulan dokumen evaluasi departemen. Klik salah satu kartu untuk membuka dokumen dan membacanya.</p>
      <div class="pmctl"><div class="pmcap" aria-live="off"></div><div class="pmbt"><button type="button" data-a="prev" aria-label="Kartu sebelumnya"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-a="pp" aria-label="Jeda putaran" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg></button><button type="button" data-a="next" aria-label="Kartu berikutnya"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div><span class="pmhint">Seret untuk memutar &middot; klik kartu untuk membuka</span></div>
    </div>
  </section></section>`);
  if(curC==='PR'){const sec=dp.querySelector('.pmx');const hp=sec&&sec.querySelector('.pmh');
    if(hp){const H=A.prh,mkp=(r)=>H.people.filter(p=>p.row===r).map((p,k)=>{const n=r*8+k;return `<span class="pp r${r}" style="left:${p.l}%;top:${p.t}%;width:${p.w}%;--du:${(6+(n*1.37)%4).toFixed(2)}s;--dl:${(-(n*.83)%6).toFixed(2)}s"><img src="${p.s}" alt="" decoding="async" style="transform:rotate(0deg)"></span>`}).join('');
      const gr=(g)=>`<img src="${g.s}" alt="" aria-hidden="true" style="position:absolute;left:0;top:${g.t}%;width:100%;height:${g.h}%;pointer-events:none;display:block">`;
      const fl=(c,f)=>`<img class="fl ${c}" src="${f.s}" alt="" style="right:auto;bottom:auto;left:${f.l}%;top:${f.t}%;width:${f.w}%">`;
      hp.setAttribute('aria-label','Foto bersama tim Partnership and Relation KSPM FEB UB');
      hp.style.background=`url(${H.bg}) 0 0/100% 100% no-repeat`;
      hp.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${H.city}" alt=""><i class="sweep"></i></div>
    ${fl('a',H.fl.a)}
    <i class="glow"></i>
    <div class="ly" style="--k:6;--ks:.14"><div class="ttl" style="top:13.2%">EVALUATION REPORT</div></div>
    <div class="ly" style="--k:12;--ks:.08">${mkp(0)}</div>
    ${gr(H.gA)}
    <div class="ly" style="--k:22;--ks:-.03">${mkp(1)}</div>
    ${gr(H.gB)}
    <div class="ly" style="--k:8;--ks:-.05"><div class="sub" style="font-size:6.39cqw;bottom:6.2%">Partnership and Relation</div></div>
    ${fl('b',H.fl.b)}
    <div class="lg" style="top:0;bottom:0;display:block">${H.lg.map(g=>`<img src="${g.s}" alt="" style="position:absolute;left:${g.l}%;top:${g.t}%;height:${g.h}cqw">`).join('')}</div>`}
    sec.innerHTML=sec.innerHTML.split('People Management').join('Partnership and Relation')}
  if(curC==='WM'){const secw=dp.querySelector('.pmx');const hw=secw&&secw.querySelector('.pmh');
    if(hw){hw.setAttribute('aria-label','Foto bersama tim Wealth Management KSPM FEB UB');
      hw.style.background='url("'+__D[0]+'") 0 0/100% 100% no-repeat';
      hw.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${__D[1]}" alt="" style="left:-5.842%;top:-20.121%;width:111.146%;opacity:.2"><i class="sweep"></i></div>
<span style="position:absolute;left:70.630%;top:-44.874%;width:49.375%;transform:rotate(-17.32deg);pointer-events:none;z-index:0"><img class="fl a" src="${__D[2]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.43"></span>
<div class="ly" style="--k:6;--ks:.14"><span class="pp r0" style="left:8.083%;top:14.444%;width:84.125%;--du:8s;--dl:0s"><img src="assets/images/image-363.webp" alt="" decoding="async"></span></div>
<div class="ly" style="--k:12;--ks:.08"><span class="pp r0" style="left:67.167%;top:31.778%;width:27.792%;--du:6.0s;--dl:0.0s"><img src="assets/images/image-364.webp" alt="" decoding="async"></span><span class="pp r0" style="left:5.500%;top:33.037%;width:22.750%;--du:7.37s;--dl:5.17s"><img src="assets/images/image-365.webp" alt="" decoding="async"></span><span class="pp r0" style="left:17.250%;top:29.556%;width:19.292%;--du:8.74s;--dl:4.34s"><img src="assets/images/image-366.webp" alt="" decoding="async"></span><span class="pp r0" style="left:59.750%;top:28.889%;width:22.042%;--du:6.11s;--dl:3.51s"><img src="assets/images/image-367.webp" alt="" decoding="async"></span></div>
<div class="ly" style="--k:22;--ks:-.03"><span class="pp r1" style="left:25.167%;top:27.556%;width:24.542%;--du:8.96s;--dl:5.36s"><img src="assets/images/image-368.webp" alt="" decoding="async"></span><span class="pp r1" style="left:47.375%;top:27.111%;width:22.625%;--du:6.33s;--dl:4.53s"><img src="assets/images/image-369.webp" alt="" decoding="async"></span><span class="pp r1" style="left:36.625%;top:23.926%;width:21.875%;--du:7.7s;--dl:3.7s"><img src="assets/images/image-370.webp" alt="" decoding="async"></span></div>
<img src="assets/images/image-371.webp" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:64.296%;width:100.000%;height:35.704%;pointer-events:none;display:block">
<span style="position:absolute;left:-29.938%;top:25.743%;width:59.896%;transform:rotate(-6.08deg);pointer-events:none;z-index:0"><img class="fl b" src="${__D[3]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.7"></span>
<div class="ly" style="--k:8;--ks:-.05"><span class="pp r0" style="left:15.375%;top:81.630%;width:69.208%;--du:9s;--dl:-3s"><img src="assets/images/image-372.webp" alt="" decoding="async"></span></div>
<div class="lg" style="top:0;bottom:0;display:block"><img src="${__D[4]}" alt="" style="position:absolute;left:43.917%;top:2.444%;width:2.792%;height:auto"><img src="${__D[5]}" alt="" style="position:absolute;left:47.583%;top:2.519%;width:5.625%;height:auto"></div>`}}
  if(curC==='CM'){const secc=dp.querySelector('.pmx');const hc=secc&&secc.querySelector('.pmh');
    if(hc){hc.setAttribute('aria-label','Foto bersama tim Creative Marketing KSPM FEB UB');
      hc.style.background='url('+__D[0]+') 0 0/100% 100% no-repeat';
      hc.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${__D[1]}" alt="" style="left:-5.842%;top:-20.121%;width:111.146%;opacity:.2"><i class="sweep"></i></div>
<span style="position:absolute;left:70.630%;top:-44.874%;width:49.375%;transform:rotate(-17.32deg);pointer-events:none"><img class="fl a" src="${__D[2]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.43"></span>
<div class="ly" style="--k:6;--ks:.14"><span class="pp r0" style="left:8.083%;top:14.444%;width:84.125%;--du:8s;--dl:0s"><img src="${__D[6]}" alt="" decoding="async"></span></div>
<div class="ly" style="--k:12;--ks:.08"><span class="pp r0" style="left:8.208%;top:29.852%;width:21.667%;--du:6.0s;--dl:0.0s"><img src="assets/images/image-373.webp" alt="" decoding="async"></span><span class="pp r0" style="left:16.625%;top:26.667%;width:21.208%;--du:7.37s;--dl:5.17s"><img src="assets/images/image-374.webp" alt="" decoding="async"></span><span class="pp r0" style="left:27.500%;top:25.111%;width:21.042%;--du:8.74s;--dl:4.34s"><img src="assets/images/image-375.webp" alt="" decoding="async"></span><span class="pp r0" style="left:75.208%;top:27.556%;width:15.625%;--du:6.11s;--dl:3.51s"><img src="assets/images/image-376.webp" alt="" decoding="async"></span><span class="pp r0" style="left:63.792%;top:24.444%;width:17.792%;--du:7.48s;--dl:2.68s"><img src="assets/images/image-377.webp" alt="" decoding="async"></span><span class="pp r0" style="left:56.625%;top:23.556%;width:16.458%;--du:8.85s;--dl:1.85s"><img src="assets/images/image-378.webp" alt="" decoding="async"></span><span class="pp r0" style="left:34.625%;top:22.519%;width:21.000%;--du:6.22s;--dl:1.02s"><img src="assets/images/image-379.webp" alt="" decoding="async"></span><span class="pp r0" style="left:44.167%;top:21.185%;width:21.375%;--du:7.59s;--dl:0.19s"><img src="assets/images/image-380.webp" alt="" decoding="async"></span></div>
<img src="${__D[7]}" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:64.296%;width:100.000%;height:35.704%;pointer-events:none;display:block">
<div class="ly" style="--k:22;--ks:-.03"><span class="pp r1" style="left:13.958%;top:51.037%;width:22.208%;--du:8.96s;--dl:5.36s"><img src="assets/images/image-381.webp" alt="" decoding="async"></span><span class="pp r1" style="left:25.417%;top:45.037%;width:20.542%;--du:6.33s;--dl:4.53s"><img src="assets/images/image-382.webp" alt="" decoding="async"></span><span class="pp r1" style="left:65.667%;top:50.222%;width:21.917%;--du:7.7s;--dl:3.7s"><img src="assets/images/image-383.webp" alt="" decoding="async"></span><span class="pp r1" style="left:55.625%;top:47.852%;width:21.375%;--du:9.07s;--dl:2.87s"><img src="assets/images/image-384.webp" alt="" decoding="async"></span><span class="pp r1" style="left:47.125%;top:46.370%;width:19.083%;--du:6.44s;--dl:2.04s"><img src="assets/images/image-385.webp" alt="" decoding="async"></span><span class="pp r1" style="left:33.292%;top:42.963%;width:25.625%;--du:7.81s;--dl:1.21s"><img src="assets/images/image-386.webp" alt="" decoding="async"></span></div>
<img src="${__D[8]}" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:78.593%;width:100.000%;height:21.407%;pointer-events:none;display:block">
<span style="position:absolute;left:-29.938%;top:25.743%;width:59.896%;transform:rotate(-6.08deg);pointer-events:none"><img class="fl b" src="${__D[3]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.7"></span>
<div class="ly" style="--k:8;--ks:-.05"><span class="pp r0" style="left:18.958%;top:81.407%;width:61.917%;--du:9s;--dl:-3s"><img src="assets/images/image-387.webp" alt="" decoding="async"></span></div>
<div class="lg" style="top:0;bottom:0;display:block"><img src="${__D[4]}" alt="" style="position:absolute;left:43.917%;top:2.444%;width:2.792%;height:auto"><img src="${__D[5]}" alt="" style="position:absolute;left:47.583%;top:2.519%;width:5.625%;height:auto"></div>`}}
  if(curC==='ER'){const sece=dp.querySelector('.pmx');const he=sece&&sece.querySelector('.pmh');
    if(he){he.setAttribute('aria-label','Foto bersama tim Equity Research and Education KSPM FEB UB');
      he.style.background='url('+__D[0]+') 0 0/100% 100% no-repeat';
      he.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${__D[1]}" alt="" style="left:-5.842%;top:-20.121%;width:111.146%;opacity:.2"><i class="sweep"></i></div>
<span style="position:absolute;left:70.630%;top:-44.874%;width:49.375%;transform:rotate(-17.32deg);pointer-events:none"><img class="fl a" src="${__D[2]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.43"></span>
<div class="ly" style="--k:6;--ks:.14"><span class="pp r0" style="left:8.083%;top:14.444%;width:84.125%;--du:8s;--dl:0s"><img src="${__D[6]}" alt="" decoding="async"></span></div>
<div class="ly" style="--k:12;--ks:.08"><span class="pp r0" style="left:60.958%;top:25.704%;width:20.208%;--du:6.0s;--dl:0.0s"><img src="assets/images/image-388.webp" alt="" decoding="async"></span><span class="pp r0" style="left:48.750%;top:22.222%;width:21.000%;--du:7.37s;--dl:5.17s"><img src="assets/images/image-389.webp" alt="" decoding="async"></span><span class="pp r0" style="left:17.375%;top:24.444%;width:18.125%;--du:8.74s;--dl:4.34s"><img src="assets/images/image-390.webp" alt="" decoding="async"></span><span class="pp r0" style="left:27.292%;top:22.000%;width:19.042%;--du:6.11s;--dl:3.51s"><img src="assets/images/image-391.webp" alt="" decoding="async"></span><span class="pp r0" style="left:37.292%;top:21.556%;width:21.333%;--du:7.48s;--dl:2.68s"><img src="assets/images/image-392.webp" alt="" decoding="async"></span></div>
<img src="${__D[7]}" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:64.296%;width:100.000%;height:35.704%;pointer-events:none;display:block">
<div class="ly" style="--k:22;--ks:-.03"><span class="pp r1" style="left:70.625%;top:43.926%;width:23.708%;--du:8.96s;--dl:5.36s"><img src="assets/images/image-393.webp" alt="" decoding="async"></span><span class="pp r1" style="left:64.708%;top:43.407%;width:22.167%;--du:6.33s;--dl:4.53s"><img src="assets/images/image-394.webp" alt="" decoding="async"></span><span class="pp r1" style="left:56.417%;top:42.593%;width:23.625%;--du:7.7s;--dl:3.7s"><img src="assets/images/image-395.webp" alt="" decoding="async"></span><span class="pp r1" style="left:4.792%;top:43.111%;width:21.292%;--du:9.07s;--dl:2.87s"><img src="assets/images/image-396.webp" alt="" decoding="async"></span><span class="pp r1" style="left:12.292%;top:42.741%;width:18.375%;--du:6.44s;--dl:2.04s"><img src="assets/images/image-397.webp" alt="" decoding="async"></span><span class="pp r1" style="left:17.625%;top:40.963%;width:22.875%;--du:7.81s;--dl:1.21s"><img src="assets/images/image-398.webp" alt="" decoding="async"></span><span class="pp r1" style="left:27.333%;top:39.778%;width:21.875%;--du:9.18s;--dl:0.38s"><img src="assets/images/image-399.webp" alt="" decoding="async"></span><span class="pp r1" style="left:50.125%;top:39.259%;width:18.417%;--du:6.55s;--dl:5.55s"><img src="assets/images/image-400.webp" alt="" decoding="async"></span><span class="pp r1" style="left:35.833%;top:38.444%;width:24.667%;--du:7.92s;--dl:4.72s"><img src="assets/images/image-401.webp" alt="" decoding="async"></span></div>
<img src="${__D[8]}" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:78.593%;width:100.000%;height:21.407%;pointer-events:none;display:block">
<span style="position:absolute;left:-29.938%;top:25.743%;width:59.896%;transform:rotate(-6.08deg);pointer-events:none"><img class="fl b" src="${__D[3]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.7"></span>
<div class="ly" style="--k:8;--ks:-.05"><span class="pp r0" style="left:23.833%;top:71.333%;width:51.917%;--du:9s;--dl:-3s"><img src="assets/images/image-402.webp" alt="" decoding="async"></span></div>
<div class="lg" style="top:0;bottom:0;display:block"><img src="${__D[4]}" alt="" style="position:absolute;left:43.917%;top:2.444%;width:2.792%;height:auto"><img src="${__D[5]}" alt="" style="position:absolute;left:47.583%;top:2.519%;width:5.625%;height:auto"></div>`}}
  if(curC==='PDI'){const secd=dp.querySelector('.pmx');const hd=secd&&secd.querySelector('.pmh');
    if(hd){hd.setAttribute('aria-label','Foto bersama tim Product Development and Innovation KSPM FEB UB');
      hd.style.background='url('+__D[0]+') 0 0/100% 100% no-repeat';
      hd.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${__D[1]}" alt="" style="left:-5.842%;top:-20.121%;width:111.146%;opacity:.2"><i class="sweep"></i></div>
<span style="position:absolute;left:70.630%;top:-44.874%;width:49.375%;transform:rotate(-17.32deg);pointer-events:none"><img class="fl a" src="${__D[2]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.43"></span>
<div class="ly" style="--k:6;--ks:.14"><span class="pp r0" style="left:8.083%;top:14.444%;width:84.125%;--du:8s;--dl:0s"><img src="${__D[6]}" alt="" decoding="async"></span></div>
<div class="ly" style="--k:12;--ks:.08"><span class="pp r0" style="left:73.875%;top:28.667%;width:18.500%;--du:6.0s;--dl:0.0s"><img src="assets/images/image-403.webp" alt="" decoding="async"></span><span class="pp r0" style="left:65.292%;top:25.778%;width:18.875%;--du:7.37s;--dl:5.17s"><img src="assets/images/image-404.webp" alt="" decoding="async"></span><span class="pp r0" style="left:7.583%;top:28.000%;width:19.625%;--du:8.74s;--dl:4.34s"><img src="assets/images/image-405.webp" alt="" decoding="async"></span><span class="pp r0" style="left:16.208%;top:24.074%;width:19.792%;--du:6.11s;--dl:3.51s"><img src="assets/images/image-406.webp" alt="" decoding="async"></span><span class="pp r0" style="left:56.292%;top:23.407%;width:20.083%;--du:7.48s;--dl:2.68s"><img src="assets/images/image-407.webp" alt="" decoding="async"></span><span class="pp r0" style="left:46.417%;top:22.444%;width:20.833%;--du:8.85s;--dl:1.85s"><img src="assets/images/image-408.webp" alt="" decoding="async"></span><span class="pp r0" style="left:23.208%;top:22.074%;width:22.875%;--du:6.22s;--dl:1.02s"><img src="assets/images/image-409.webp" alt="" decoding="async"></span><span class="pp r0" style="left:33.417%;top:22.148%;width:22.083%;--du:7.59s;--dl:0.19s"><img src="assets/images/image-410.webp" alt="" decoding="async"></span></div>
<img src="assets/images/image-411.webp" alt="" aria-hidden="true" style="position:absolute;left:0.833%;top:70.667%;width:99.167%;height:29.333%;pointer-events:none;display:block"><img src="${__D[8]}" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:78.593%;width:100.000%;height:21.407%;pointer-events:none;display:block">
<div class="ly" style="--k:22;--ks:-.03"><span class="pp r1" style="left:65.000%;top:43.407%;width:20.542%;--du:8.96s;--dl:5.36s"><img src="assets/images/image-412.webp" alt="" decoding="async"></span><span class="pp r1" style="left:49.833%;top:38.222%;width:24.167%;--du:6.33s;--dl:4.53s"><img src="assets/images/image-413.webp" alt="" decoding="async"></span><span class="pp r1" style="left:14.250%;top:42.741%;width:22.042%;--du:7.7s;--dl:3.7s"><img src="assets/images/image-414.webp" alt="" decoding="async"></span><span class="pp r1" style="left:27.458%;top:38.741%;width:22.458%;--du:9.07s;--dl:2.87s"><img src="assets/images/image-415.webp" alt="" decoding="async"></span><span class="pp r1" style="left:39.875%;top:37.926%;width:20.458%;--du:6.44s;--dl:2.04s"><img src="assets/images/image-416.webp" alt="" decoding="async"></span></div>
<img src="assets/images/image-417.webp" alt="" aria-hidden="true" style="position:absolute;left:0.000%;top:69.185%;width:100.000%;height:30.815%;pointer-events:none;display:block">
<span style="position:absolute;left:-29.938%;top:25.743%;width:59.896%;transform:rotate(-6.08deg);pointer-events:none"><img class="fl b" src="${__D[3]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.7"></span>
<div class="ly" style="--k:8;--ks:-.05"><span class="pp r0" style="left:14.708%;top:71.704%;width:70.792%;--du:9s;--dl:-3s"><img src="assets/images/image-418.webp" alt="" decoding="async"></span></div>
<div class="lg" style="top:0;bottom:0;display:block"><img src="${__D[4]}" alt="" style="position:absolute;left:43.917%;top:2.444%;width:2.792%;height:auto"><img src="${__D[5]}" alt="" style="position:absolute;left:47.583%;top:2.519%;width:5.625%;height:auto"></div>`}}
  if(curC==='PM'){const secm=dp.querySelector('.pmx');const hm=secm&&secm.querySelector('.pmh');
    if(hm){hm.setAttribute('aria-label','Foto bersama tim People Management KSPM FEB UB');
      hm.style.background='url('+__D[0]+') 0 0/100% 100% no-repeat';
      hm.innerHTML=`<div class="ly" style="--k:-10;--ks:.22"><img class="city" src="${__D[1]}" alt="" style="left:-5.842%;top:-20.121%;width:111.146%;opacity:.2"><i class="sweep"></i></div>
<span style="position:absolute;left:70.630%;top:-44.874%;width:49.375%;transform:rotate(-17.32deg);pointer-events:none"><img class="fl a" src="${__D[2]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.43"></span>
<div class="ly" style="--k:6;--ks:.14"><span class="pp r0" style="left:8.083%;top:14.444%;width:84.125%;--du:8s;--dl:0s"><img src="${__D[6]}" alt="" decoding="async"></span></div>
<div class="ly" style="--k:12;--ks:.08"><span class="pp r0" style="left:8.813%;top:27.583%;width:17.740%;--du:6.00s;--dl:0.00s"><img src="assets/images/image-419.webp" alt="" decoding="async"></span><span class="pp r0" style="left:69.999%;top:28.254%;width:19.972%;--du:7.37s;--dl:5.17s"><img src="assets/images/image-420.webp" alt="" decoding="async"></span><span class="pp r0" style="left:61.546%;top:24.032%;width:19.474%;--du:8.74s;--dl:4.34s"><img src="assets/images/image-421.webp" alt="" decoding="async"></span><span class="pp r0" style="left:16.963%;top:24.939%;width:18.178%;--du:6.11s;--dl:3.51s"><img src="assets/images/image-422.webp" alt="" decoding="async"></span><span class="pp r0" style="left:24.596%;top:24.214%;width:19.040%;--du:7.48s;--dl:2.68s"><img src="assets/images/image-423.webp" alt="" decoding="async"></span><span class="pp r0" style="left:50.773%;top:22.276%;width:19.738%;--du:8.85s;--dl:1.85s"><img src="assets/images/image-424.webp" alt="" decoding="async"></span><span class="pp r0" style="left:31.307%;top:22.109%;width:20.622%;--du:6.22s;--dl:1.02s"><img src="assets/images/image-425.webp" alt="" decoding="async"></span><span class="pp r0" style="left:41.881%;top:20.469%;width:21.149%;--du:7.59s;--dl:0.19s"><img src="assets/images/image-426.webp" alt="" decoding="async" style="transform:rotate(4.96deg)"></span></div>
<img src="${A.prh.gA.s}" alt="" aria-hidden="true" style="position:absolute;left:0;top:62.963%;width:100%;height:37.037%;pointer-events:none;display:block">
<div class="ly" style="--k:22;--ks:-.03"><span class="pp r1" style="left:66.159%;top:44.456%;width:18.812%;--du:8.96s;--dl:5.36s"><img src="assets/images/image-427.webp" alt="" decoding="async"></span><span class="pp r1" style="left:12.646%;top:43.502%;width:19.326%;--du:6.33s;--dl:4.53s"><img src="assets/images/image-428.webp" alt="" decoding="async"></span><span class="pp r1" style="left:20.895%;top:43.997%;width:22.661%;--du:7.70s;--dl:3.70s"><img src="assets/images/image-429.webp" alt="" decoding="async"></span><span class="pp r1" style="left:29.134%;top:44.984%;width:22.598%;--du:9.07s;--dl:2.87s"><img src="assets/images/image-430.webp" alt="" decoding="async"></span><span class="pp r1" style="left:55.364%;top:45.558%;width:23.671%;--du:6.44s;--dl:2.04s"><img src="assets/images/image-431.webp" alt="" decoding="async"></span><span class="pp r1" style="left:47.692%;top:44.934%;width:21.505%;--du:7.81s;--dl:1.21s"><img src="assets/images/image-432.webp" alt="" decoding="async"></span><span class="pp r1" style="left:39.313%;top:45.063%;width:19.022%;--du:9.18s;--dl:0.38s"><img src="assets/images/image-433.webp" alt="" decoding="async"></span></div>
<img src="${A.prh.gB.s}" alt="" aria-hidden="true" style="position:absolute;left:0;top:67.160%;width:100%;height:32.840%;pointer-events:none;display:block">
<span style="position:absolute;left:-29.938%;top:25.743%;width:59.896%;transform:rotate(-6.08deg);pointer-events:none"><img class="fl b" src="${__D[3]}" alt="" style="position:relative;right:auto;bottom:auto;left:auto;top:auto;width:100%;height:auto;display:block;opacity:0.7"></span>
<div class="ly" style="--k:8;--ks:-.05"><span class="pp r0" style="left:15.817%;top:79.496%;width:68.733%;--du:9s;--dl:-3s"><img src="assets/images/image-434.webp" alt="" decoding="async"></span></div>
<div class="lg" style="top:0;bottom:0;display:block"><img src="assets/images/image-435.webp" alt="" style="position:absolute;left:42.646%;top:2.661%;width:5.264%;height:auto"><img src="assets/images/image-436.webp" alt="" style="position:absolute;left:47.376%;top:2.360%;width:6.047%;height:auto"></div>`}}
  if(curC!=='PM'&&curC!=='PR'){const sec2=dp.querySelector('.pmx');const dd=DATA.find(x=>x.c===curC);if(sec2&&dd){sec2.innerHTML=sec2.innerHTML.split('People Management').join(dd.n.split('&').join('&amp;'))}}
  const V=document.createElement('div');V.className='pmv';V.hidden=true;V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.setAttribute('aria-label','Pembaca dokumen Evaluation Report');
  const PN=['Cover Evaluation Report'].concat(T);
  V.innerHTML=`<div class="pmvt"><button class="pmvb" type="button" aria-label="Kembali ke carousel Evaluation Report"><span class="ar" aria-hidden="true">&larr;</span><span class="bt">Kembali</span></button><div class="pmvh"><small>Part Overview</small><b class="t"></b></div><div class="pmvn" aria-live="polite" aria-atomic="true"><small>Page Indicator</small><b class="n"></b></div></div><div class="pmvs" tabindex="0">${A.big.map((s,k)=>`<figure class="pg"><img src="${s}" alt="Halaman ${k+1} dari ${A.big.length}: ${PN[k]}" decoding="async" draggable="false"></figure>`).join('')}</div>`;
  document.body.appendChild(V);
  const q=(s,r=dp)=>r.querySelector(s),hero=q('.pmh'),ring=q('#pmring'),scene=q('.pmscene'),track=q('.pmtrack'),cs=[...track.querySelectorAll('.pmc')],cap=q('.pmcap'),ppb=q('[data-a=pp]');
  const sc=V.querySelector('.pmvs'),pgs=[...sc.querySelectorAll('.pg')],vt=V.querySelector('.t'),vn=V.querySelector('.n'),backBtn=V.querySelector('.pmvb');
  let ang=0,tw=null,paused=false,drag=false,moved=false,sup=false,hov=false,heroIn=false,ringIn=false,raf=0,mx=0,my=0,cx=0,cy=0,syv=null,fcur=-1,open=-1,phase='idle',page=1,lastFocus=null,docPushed=false,angBefore=0;
  const offs=[];const on=(t,e,f,o)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o))};
  let BO=.07;
  /* Orbit elips diagonal: radius, ukuran kartu, tinggi panggung dan ukuran tulisan tengah dihitung dari ukuran nyata di layar (diukur), bukan angka tetap */
  function layout(){
    const rw=ring.clientWidth;if(!rw)return;
    const narrow=rw<700,pad=14,kk=2*Math.tan(Math.PI/N);
    let R=narrow?rw*.62:Math.min(330,rw*.29),cw=0,ch=0,Lx=0,Rx=0,Tp=0,Bt=0,inner=1e9;
    track.style.transform=`rotateZ(${-TURN}deg) rotateX(${-ELEV}deg)`;ring.style.setProperty('--el',ELEV+'deg');ring.style.setProperty('--tn',TURN+'deg');
    ring.style.setProperty('--cy','50%');scene.style.perspectiveOrigin='50% 50%';
    const Rmax=narrow?1e9:R;
    for(let it=0;it<5;it++){
      cw=Math.max(26,kk*R*.9);ch=cw*9/16;
      ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');ring.style.setProperty('--R',R+'px');ring.style.setProperty('--st',STEP+'deg');
      scene.style.perspective=Math.round(R*4.8+200)+'px';
      cs.forEach((c,i)=>pose(c,i,0));
      const t=track.getBoundingClientRect(),ox=t.left,oy=t.top;Lx=Rx=Tp=Bt=0;inner=1e9;
      cs.forEach(c=>{const r=c.firstElementChild.getBoundingClientRect();
        Lx=Math.max(Lx,ox-r.left);Rx=Math.max(Rx,r.right-ox);Tp=Math.max(Tp,oy-r.top);Bt=Math.max(Bt,r.bottom-oy);
        inner=Math.min(inner,Math.hypot(Math.max(r.left-ox,0,ox-r.right),Math.max(r.top-oy,0,oy-r.bottom)))});
      const need=2*Math.max(Lx,Rx)+2*pad+cw*.7;
      const ra=(rw-2)/need;if(Math.abs(ra-1)<.03||(ra>1&&R>=Rmax))break;R=Math.min(Rmax,R*ra);
    }
    const bm=cw*.35,cy=Math.round(pad+bm+Tp);
    ring.style.setProperty('--cy',cy+'px');scene.style.perspectiveOrigin='50% '+cy+'px';
    ring.style.height=Math.round(cy+Bt+bm+pad+CTL)+'px';
    ring.classList.toggle('sm',cw<130);
    BO=cw>=200?.07:Math.min(.7,.07+(200-cw)/200*.7);          /* kartu paling depan membesar agar terbaca */
    /* judul "Evaluation Report" mengikuti referensi: besar, renggang, dua warna; lebarnya mengikuti lebar orbit (diukur) */
    const pt=ring.querySelector('.pmt'),orbitW=Lx+Rx,target=Math.min(rw*.8,orbitW*1.1);
    ring.classList.toggle('np',rw<=520);
    ring.style.setProperty('--tf','50px');
    const w50=pt.offsetWidth||1,tf=Math.max(18,50*target/w50);
    ring.style.setProperty('--tf',tf.toFixed(1)+'px');ring.style.setProperty('--hh',(pt.offsetHeight/2).toFixed(1)+'px');ring.style.setProperty('--pf',Math.max(10,Math.min(13.5,rw*.011)).toFixed(1)+'px');ring.style.setProperty('--pw',Math.round(Math.min(300,orbitW*.42))+'px');
    la=NaN;applyRing();
  }
  const pose=(c,i,a)=>{const th=i*STEP+a,e=((th%360)+360)%360;c.style.setProperty('--th',th.toFixed(2)+'deg');c.style.setProperty('--yw',(YAW*Math.sin(e*Math.PI/180)).toFixed(2)+'deg');return e};
  const setCap=i=>{cap.innerHTML=`<i>${String(i+1).padStart(2,'0')}</i>${T[i]}`};
  let la=NaN;
  function applyRing(){
    if(ang===la)return;la=ang;
        let best=-2,bi=0;
    cs.forEach((c,i)=>{const e=pose(c,i,ang),f=Math.cos(e*Math.PI/180);if(f>best){best=f;bi=i}
      c.style.setProperty('--dm',(.64*Math.pow(1-(f+1)/2,.9)).toFixed(3));c.style.setProperty('--sc',(1+BO*Math.max(0,(f-.8)/.2)).toFixed(3))});
    if(bi!==fcur){if(fcur>=0)cs[fcur].classList.remove('fr');cs[bi].classList.add('fr');fcur=bi;setCap(bi)}
  }
  function tweenTo(to,dur){return new Promise(res=>{if(RM||dur<=1){ang=to;applyRing();res();return}tw={from:ang,to,t0:performance.now(),dur,res};setTimeout(()=>{if(tw&&tw.to===to){ang=to;const r=tw.res;tw=null;applyRing();r()}},dur+400)})}
  const toFront=i=>{let d=((-i*STEP-ang)%360+360)%360;if(d>180)d-=360;return ang+d};
  const nudge=d=>{if(phase!=='idle')return;const base=tw?tw.to:ang;tweenTo(Math.round(base/STEP)*STEP+d*STEP,800)};
  let last=performance.now();
  function loop(t){
    raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
    if(document.hidden||!document.body.classList.contains('route-dept')||!(heroIn||ringIn))return;
    if(heroIn){
      cx+=(mx-cx)*.06;cy+=(my-cy)*.06;hero.style.setProperty('--mx',cx.toFixed(3));hero.style.setProperty('--my',cy.toFixed(3));
      const r=hero.getBoundingClientRect(),s=Math.max(-200,Math.min(900,-r.top)).toFixed(0);if(s!==syv){syv=s;hero.style.setProperty('--sy',s)}
    }
    if(ringIn){
      if(tw){const p=Math.min(1,(t-tw.t0)/tw.dur);ang=tw.from+(tw.to-tw.from)*ease(p);if(p>=1){const r=tw.res;tw=null;r()}}
      else if(!paused&&!drag&&phase==='idle'&&!RM)ang-=5*dt*(hov?.3:1);
      applyRing();
    }
  }
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===hero)heroIn=e.isIntersecting;else ringIn=e.isIntersecting}));io.observe(hero);io.observe(ring);offs.push(()=>io.disconnect());
    const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');rv.unobserve(e.target)}}),{threshold:.12});
    dp.querySelectorAll('.pmx [data-pr]').forEach(e=>rv.observe(e));offs.push(()=>rv.disconnect());
    requestAnimationFrame(()=>hero.classList.add('on'));
  }else{heroIn=ringIn=true;dp.querySelectorAll('.pmx [data-pr]').forEach(e=>e.classList.add('on'))}
  if(matchMedia('(pointer:fine)').matches&&!RM){on(hero,'pointermove',e=>{if(e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*2;my=((e.clientY-r.top)/r.height-.5)*2});on(hero,'pointerleave',()=>{mx=my=0})}
  /* interaksi cincin */
  let x0=0,y0=0,a0=0;
  on(scene,'pointerdown',e=>{if(e.button>0||phase!=='idle')return;drag=true;moved=false;x0=e.clientX;y0=e.clientY;a0=tw?tw.to:ang;tw=null;scene.classList.add('dr')});
  on(window,'pointermove',e=>{if(!drag)return;const dx=e.clientX-x0,dy=e.clientY-y0,dp=dx*Math.cos(TURN*Math.PI/180)-dy*Math.sin(TURN*Math.PI/180);if(Math.hypot(dx,dy)>6)moved=true;if(moved){ang=a0+dp*.35}});
  const up=()=>{if(!drag)return;drag=false;scene.classList.remove('dr');if(moved){sup=true;setTimeout(()=>{sup=false},0)}};
  on(window,'pointerup',up);on(window,'pointercancel',up);
  on(ring,'pointerenter',e=>{if(e.pointerType==='mouse')hov=true});on(ring,'pointerleave',()=>{hov=false});
  on(ring,'pointerover',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest('.pmc');if(c)setCap(cs.indexOf(c))});
  on(ring,'pointerout',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest('.pmc'),n=e.relatedTarget&&e.relatedTarget.closest?e.relatedTarget.closest('.pmc'):null;if(c&&n!==c)setCap(fcur)});
  on(ring,'keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();nudge(1)}else if(e.key==='ArrowRight'){e.preventDefault();nudge(-1)}});
  on(ring,'click',e=>{const b=e.target.closest('[data-a]');if(b){const a=b.dataset.a;if(a==='prev')nudge(1);else if(a==='next')nudge(-1);else{if(phase!=='idle')return;paused=!paused;b.setAttribute('aria-pressed',paused);b.setAttribute('aria-label',paused?'Putar kartu':'Jeda putaran');b.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>'}return}
    const c=e.target.closest('.pmc');if(c&&!sup&&phase==='idle')openDoc(cs.indexOf(c))});
  /* pembaca dokumen: kartu terbang ke tengah dan masuk ke dokumen */
  const rectOf=(el)=>el.getBoundingClientRect();
  function fly(src,from,to,keys,dur){
    const f=document.createElement('figure');f.className='pmfly';f.innerHTML=`<img src="${src}" alt="">`;
    Object.assign(f.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});V.appendChild(f);
    const dx=from.left+from.width/2-(to.left+to.width/2),dy=from.top+from.height/2-(to.top+to.height/2),sx=from.width/to.width,sy=from.height/to.height;
    const A0=`translate(${dx}px,${dy}px) scale(${sx},${sy}) perspective(900px) rotateX(${keys[0]}deg)`,A1=`translate(0px,0px) scale(1,1) perspective(900px) rotateX(${keys[1]}deg)`;
    const an=f.animate([{transform:A0},{transform:A1}],{duration:RM?1:dur,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
    return an.finished.catch(()=>{}).then(()=>f);
  }
  /* penunjuk posisi: PART OVERVIEW + PAGE INDICATOR ("2 OF 7") */
  function showPage(n,instant){
    if(n===page&&vn.textContent)return;page=n;
    vt.textContent=PN[n-1];vn.textContent=`${n} OF ${pgs.length}`;   /* langsung, tanpa timer */
    if(instant||RM)return;
    [vt,vn].forEach(el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')});
  }
  const updPage=()=>{
    if(phase==='idle')return;
    /* halaman dengan area terlihat terbesar = halaman yang sedang dibaca (akurat di desktop maupun HP) */
    const m=sc.getBoundingClientRect();let b=0,best=-1;
    pgs.forEach((p,k)=>{const r=p.getBoundingClientRect(),v=Math.min(r.bottom,m.bottom)-Math.max(r.top,m.top);if(v>best+1){best=v;b=k}});
    if(sc.scrollTop<=2)b=0;
    if(sc.scrollTop+sc.clientHeight>=sc.scrollHeight-4)b=pgs.length-1;
    showPage(b+1);
  };
  on(sc,'scroll',updPage,{passive:true});
  let flyEl=null,flyAn=null,failsafe=0;
  function flyDoc(src,from,to,keys,dur){
    return new Promise(res=>{
      killFly();
      const f=document.createElement('figure');f.className='pmfly';f.innerHTML=`<img src="${src}" alt="">`;
      Object.assign(f.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'});V.appendChild(f);flyEl=f;
      const dx=from.left+from.width/2-(to.left+to.width/2),dy=from.top+from.height/2-(to.top+to.height/2),sx=from.width/to.width,sy=from.height/to.height;
      const A0=`translate(${dx}px,${dy}px) scale(${sx},${sy}) perspective(900px) rotateX(${keys[0]}deg)`,A1=`translate(0px,0px) scale(1,1) perspective(900px) rotateX(${keys[1]}deg)`;
      let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(failsafe);res()};
      failsafe=setTimeout(fin,(RM?1:dur)+500); /* jaring pengaman: state tidak pernah macet */
      try{flyAn=f.animate([{transform:A0},{transform:A1}],{duration:RM?1:dur,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});flyAn.onfinish=fin;flyAn.oncancel=fin}catch(e){fin()}
    });
  }
  function killFly(){clearTimeout(failsafe);if(flyAn){try{flyAn.onfinish=flyAn.oncancel=null;flyAn.cancel()}catch(e){}flyAn=null}if(flyEl){flyEl.remove();flyEl=null}}
  const token=()=>{token.n=(token.n||0)+1;return token.n};
  function openDoc(i){
    if(phase!=='idle')return;
    const my=token();phase='opening';open=i;lastFocus=cs[i];angBefore=ang;tw=null;drag=false;hov=false;
    const card=cs[i],rc=rectOf(card.querySelector('.f'));
    V.hidden=false;document.documentElement.style.overflow='hidden';
    page=0;vn.textContent='';showPage(i+2,true);
    sc.style.opacity=0;sc.style.scrollBehavior='auto';void V.offsetWidth;V.classList.add('on');
    sc.scrollTop=Math.max(0,pgs[i+1].offsetTop-20);sc.style.scrollBehavior='';
    /* riwayat browser: tombol Back browser menutup dokumen, bukan halaman People Management */
    try{const st=Object.assign({},history.state||{},{pmdoc:i});history.pushState(st,'',location.href);docPushed=true}catch(e){docPushed=false}
    const tr=rectOf(pgs[i+1].querySelector('img'));card.classList.add('away');
    flyDoc(A.big[i+1],rc,tr,[-12,0],800).then(()=>{
      if(token.n!==my||phase!=='opening')return;
      killFly();sc.style.opacity=1;phase='open';updPage();
      try{sc.focus({preventScroll:true})}catch(e){}
    });
  }
  /* menutup UI dokumen dan mengembalikan state carousel; bisa dipanggil kapan pun (juga saat animasi buka) */
  function closeUI(){
    if(phase==='idle'||phase==='closing')return;
    const my=token(),i=open,card=cs[i],pgi=pgs[i+1];
    const wasOpening=phase==='opening';phase='closing';
    const vis=pgi&&(()=>{const r=pgi.querySelector('img').getBoundingClientRect();return r.bottom>110&&r.top<innerHeight-60})();
    let from;
    if(vis&&!wasOpening)from=pgi.querySelector('img').getBoundingClientRect();
    else{const w=Math.min(innerWidth*.86,(innerHeight-130)*16/9),h=w*9/16;from={left:(innerWidth-w)/2,top:(innerHeight-h)/2,width:w,height:h}}
    const rc=rectOf(card.querySelector('.f'));
    sc.style.opacity=0;V.classList.remove('on');
    flyDoc(A.big[i+1],from,rc,[0,TILT*.7],650).then(()=>{if(token.n===my)finishClose(i)});
    setTimeout(()=>{if(phase==='closing'&&token.n===my)finishClose(i)},1600); /* cadangan terakhir */
  }
  function finishClose(i){
    killFly();cs.forEach(c=>c.classList.remove('away'));
    V.hidden=true;V.classList.remove('on');sc.style.opacity=0;
    document.documentElement.style.overflow='';
    open=-1;phase='idle';drag=false;moved=false;sup=false;hov=false;tw=null;
    ang=angBefore;la=NaN;applyRing();            /* rotasi persis seperti sebelum dibuka */
    last=performance.now();                      /* dt normal, auto-rotate lanjut mulus */
    if(lastFocus){try{lastFocus.focus({preventScroll:true})}catch(e){}}
  }
  /* closeDoc dipakai tombol Back/Esc: tutup UI lalu buang entri riwayat yang kita tambahkan */
  function closeDoc(){
    if(phase==='idle'||phase==='closing')return;
    closeUI();
    if(docPushed){docPushed=false;try{history.back()}catch(e){}}
  }
  on(backBtn,'click',e=>{e.preventDefault();e.stopPropagation();closeDoc()});
  on(document,'keydown',e=>{if(e.key==='Escape'&&phase!=='idle'){e.preventDefault();closeDoc()}});
  /* tombol Back browser/HP: tutup dokumen saja; router utama melihat state PM yang sama dan tidak melakukan apa pun */
  on(window,'popstate',()=>{if(phase!=='idle'&&phase!=='closing'&&docPushed){docPushed=false;closeUI()}});
  on(window,'resize',layout);
  if('ResizeObserver' in window){const ro=new ResizeObserver(layout);ro.observe(hero);offs.push(()=>ro.disconnect())}
  layout();applyRing();raf=requestAnimationFrame(loop);
  inst={destroy(){cancelAnimationFrame(raf);killFly();offs.forEach(f=>f());V.remove();document.documentElement.style.overflow='';open=-1;phase='idle';docPushed=false}};
}
/* bungkus renderDept tanpa mengubah isinya: fitur baru hanya muncul di departemen PM */
const _rd=renderDept;
renderDept=function(i){const r=_rd.apply(this,arguments);try{if(DATA[i]&&(DATA[i].c==='PM'||DATA[i].c==='PR'||DATA[i].c==='WM'||DATA[i].c==='CM'||DATA[i].c==='ER'||DATA[i].c==='PDI')){curC=DATA[i].c;mount()}else if(inst){inst.destroy();inst=null}}catch(err){console.error('People Management:',err)}return r};
/* kasus buka langsung lewat #dept-PM (renderDept sudah jalan sebelum pembungkus terpasang) */
try{if(typeof inDept==='number'&&inDept>=0&&(DATA[inDept].c==='PM'||DATA[inDept].c==='PR'||DATA[inDept].c==='WM'||DATA[inDept].c==='CM'||DATA[inDept].c==='ER'||DATA[inDept].c==='PDI')){curC=DATA[inDept].c;mount()}}catch(err){console.error('People Management:',err)}
})();
