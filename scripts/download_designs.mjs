import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const screens = [
  {
    id: "4aa349e5296d46d1b88f377a5770c046",
    title: "Executive Reports",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uj0gZ5YwczefcBhKY-kFt8EsLdJuwx0ZlXV6YjD8WUOMpqMIjNXz-RLC2bamSInbg8a3w21oWe4z-jVo6mwGTMmHT3eZAXDuOOYGcub2q2p60Qzy3bHjhKd_neBwgIfaR-hvn8r3NzQJjJgIrMmAY6oGVDdfQdE0kKKnNak8lym9xQQB4n7Swv-WRO50Th7AjO5EO9zuMQ3EYVLo1WXLZHX4eMMKVSHuMSly89Qq0IP5CkprGOg_hSvEWTv",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzMzY2NkYTE2MzI4YjQwMTJhNTc2ODY5NGE1MDA0ODllEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "b401e32467214007bad0c9595931d79a",
    title: "Dashboard",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ujIDAMNXqDvZoS8wduSTwjaffbphqtTNOH1P5XJaQipsCePultQ7wPwqWCPVxZ-I6hjTbCe6HKMzJMg3Q29_W7OKEz8QL5u7d3yqqf1VZj73vdSnzIaEtuU2nSGuGKB-R05txvoPzAjETamKyNYSz5yEULoU_3akBzd-OB_Izl2PUUxWigb5sg6GQB7Mu1pWZ8KZHimvtJz1RMWbx00t2ASoRT6la8QbH6RMSCXvDK0YXknu75h2HGwwVq1",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Y1MzZjZWUyNGRkYTQzODliMmIwMGJkYjIxYTFhOTI4EgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "f4d96813aec845029d497b6465b5ae58",
    title: "AI Task Feed",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uiylxnUQ6tMgFOYFj56K0oFTpov_4HA6o3CsEiatccce6wr5SkAVZ0fo-Z6Y7q2cpOyZX85CkqCjINUBrb7_WvUoW6XebXJOp5bd6c9_rdEQKJ42L1Vt2q4z7BXOtBHq8nIFk1bbRomfQFt7db10BVyZbhvfKqxi5kOLZBHT2yHotpbU64B_NGySsINWQvXvJny4qKap4vm0Ez1DZJnGeKEyGq04giReEEJ1sz8u8YIT7-hyOXNZGRaA9jb",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Q1MjUzM2E3YTVhYzRlMTA4MmUzZTQ5Nzk1ZmEwZjFjEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "a07485b244354253aada999ab4124e1d",
    title: "Initialize Workspace",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ug7JmGbOFHtgNqRF4Q7izSYf6ElyeUMsMxevoDL9B5SSPtXuflytZewyMhoRm722lgWqB4uuL1QS6s0JzdRlsveCgRXhy7K1LhOAyB7D_HgWGKa6Lc9vD1AztKRsbkrXho_kdetJ0kTOlB5BUIDU0wxAI_cL0GFK3LTCdJ7rcxRVBjGqzXZswhUdKUZDOxwMsF5HNox0o27Uc3OjA0aaPDEL4s2iwO6j0v2_SAfIPStFPTfY1pbHpBvHpOq",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2RmODdjNjE2N2MwYjRlM2ViMWI0NzE1NTU2ZTQ2NjZhEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "cb58b803f9904ebd81c730fdf47cfec8",
    title: "Semantic Search",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uhcJKuWyXJLmkLpUZ0nxwKjTNleyQjnhr16OY0CZEsKArnPvruMf5zsScRyla5h2ycQT_psjGBhUm5YV-BxjGKRMIss-vAppgUy7oaWk5lroX2_1G--51pIpVaIQMK4OiWV1mwzlwfCO2uNUYLSY9DIXEXmG5sQGdy5ny9MXh1yjFxbM11pyb6Xb24s3cgNpmhDFXVxkRkTc79zMPuu7Z6y3-n4DNHhqyV0cXV6IM08PJVq1ceTY03pIJ2d",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzlmYjMwZjQ4NTNlZDRlZGVhZTMwMDg4YWJiODk0Yzc5EgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "d578cde4944b4fa996c1d0b00dadcebc",
    title: "Collaboration Intelligence",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ujiTwWgOhnQbFOf_z9aGdlOcRhwUd6TlL3VCjVrA3TDgMB5ZKjExFka8kEQtvkPszPKKCaMoI4v_-DRH21WawqyWn7hi2LfQ-Eh7mFtaDB5NC4G66IHFa1Fxf2qbVFt0TBuzlrC6uOwpUDeu3ogZTLCS0WJImkVVNq9skfa17ataYDaqv6lUF-zpiiFYwwg6Cxf0RyYKLEPqb-Y0pzsJ_pq4ocQEQa-Iy4CEcZPLmr0zeGIyRpUxUSxZCVL",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzNmZTMyOGViODQ0YTQyZmI4OWU4MDEyMDFhMTBiYjYzEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "7a166aea5b964f2f8bf0f7db0b17acde",
    title: "AI Context Export",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ujEVQzqkCgCEFbcoEDnJQXP7LRjjjiDl60g_r0rM__2inlbwywWE4iOa6iU6SAb1UXfZYmHwYbzpqcGzzfmRhyS0bf5abZlgLGBpu3b5Qcq5o_8GVf7Is5aRT1V4GGfjmJWp1Mvf6LuRfgysQSV1_TVz0uFPDyegfP3-KSHg6c-kHrIBIlQ9X_XAG1_RQqCpjxgyFEIXWkorn6m65rBRgWjQEYXCp8Xf7Skvpg5KnB6b9l9oSezE62MGIiA",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzU5MTYyNDE5MDcyOTRiMjE4ZTBhN2ZkMmYxMDJkNDQ2EgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "36b867348e6640e1899a7e978aea9764",
    title: "Projects Hub",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ugaYYkdBV8t9uzD1pqlhE76_T2tSMTNNq-2Fj_0GATmwoEa2rHFnoEBYWfmfh1L5488mcwVSJn3xMa2JbUeB6vHFX5cJcmB-ZrWQQaVxP9uA1uddbxz2OIv7WT1dPvCRYtstCkfPwR76IKSDMkGjVHJhB1WljdwApyMSISnxel6OOstK6q4EwWYZa627UoIbDjKaZyoToq8zgxbqm2ItEbBNvK_8zLca_K88JxDNudgZMC47Ga8F2SmBHc",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzQzMTdhYmM3NzMzZjQ5NWFhODE3ZWVjNDBkNTkwYTU2EgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "c6a4ebe4ad0c48a79ee0c8bed85690f2",
    title: "Timeline Memory",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ugsSfL3LPDWgQjgHyBqrTfI7vihqtkDdbHXSunKe9mrFR8JZYPO5Pier4lzpq3Fn9VIjBkwJdi_sQkS892cVT6KudG-ZpDEd-jD0s219d_2babXnqXdIdUHSwBSllBHWSGj4f_5YIWY4dyx9UZBrfVdu4Vs0bGjsJ1bNgPTKh0_jlBRT7M4NTIITiUcyowqWTpebT6Q1WijSqSDU0Nw0rSxEEji8Hm97HF-EeoEqQ51DCle0jJ4j0fsD3Y",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2IxM2NjYWIyMmY3ZTQ0ZDI4YjFlNGVhNjI4YjU2NTNmEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "98f4d357b3634dc2b4036c44d45486e0",
    title: "Your Memory Layer",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0ui6Mf4UHH4J6W5esyr00-10QzXNvEf6F2h4Aqc1Nenin6qCxldmpUcltsXddZqzcwl2CNCvMTX42eIXERTQTmn-lKBMGydRU5C722ixnJ7dUJ32OxBbYkMHWwWYXPRxS_Gtmwh3J1QcNeXebl4Uz-opP_0CvWjJQuYfM43fT-qgodEm_4CHg_qqCS0nMeBR76zgMEmvIZTgDvbvAJXHYVFGm7QDFHNk7TXkiT6TTilM7AfclBcGM_4bVbTE",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzIzMTczZWM1NzliYjQ2Mzg5ZDFlYWE4ZjRjYjkyMjJiEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  },
  {
    id: "c79b726b7a5c4409a5658dfe683c7bab",
    title: "Skill Intelligence",
    imageUrl: "https://lh3.googleusercontent.com/aida/ADBb0uhPuVfG4YmWRNqgpuO550XMyNIyeCqBCCxzUrpdKVk-rEvU8D3xVRkw5T3fGnw5YOCC2-koYcbhw_dw9lia5YHVttX4WdAmI4jTcNA5n_87lDpl4uDHWcJhajEqNC35i_sGMxcVJ9tQCSNEC0zTN30dt5N0XLxsAn0wj1XHUc1TrFQIcxnEhwNqiV8GN8P28yYbw0t4CYBy3Ar8OqZ3gPJij7ADnKdioV1cznDqXyoJH9bR_hkeoXhb_yla",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzQyOTIxYmVmNDM2NTQxZmI4NmI2NDgzM2FkNTM1OTlkEgsSBxDx4YCytRQYAZIBJAoKcHJvamVjdF9pZBIWQhQxNTY2MzUyMzY4MDgzMjg5OTU1MQ&filename=&opi=89354086"
  }
];

const targetDir = './designs';
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir);
}

for (const screen of screens) {
  const safeTitle = screen.title.replace(/[: ]/g, '_');
  
  // Download Image
  const imgPath = path.join(targetDir, `${safeTitle}.webp`);
  console.log(`Downloading image for ${screen.title}...`);
  try {
    execSync(`curl -L "${screen.imageUrl}" -o "${imgPath}"`);
  } catch (e) {
    console.error(`Failed to download image for ${screen.title}`);
  }

  // Download HTML
  const htmlPath = path.join(targetDir, `${safeTitle}.html`);
  console.log(`Downloading HTML for ${screen.title}...`);
  try {
    execSync(`curl -L "${screen.htmlUrl}" -o "${htmlPath}"`);
  } catch (e) {
    console.error(`Failed to download HTML for ${screen.title}`);
  }
}

console.log("All downloads completed.");
