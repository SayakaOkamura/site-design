const e=[1,1.5,2],c=1;function i(n){return e[(e.indexOf(n)+1)%e.length]}function a(n,r,s=.05){let t=n;for(;t>1e-6;){const o=Math.min(s,t);r(o),t-=o}}export{c as D,i as n,a as r};
