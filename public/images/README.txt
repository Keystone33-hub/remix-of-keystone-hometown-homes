Put the site photos in this folder with exactly these names:

  keystone-logo.jpg                  (from Keystone_Logo.jpg)
  stacey-headshot-arms-crossed.png   (from Stacey_Headshot_ArmsCrossed.png)
  stacey-headshot-blazer.png         (from Stacey_Headshot_Blazer.png)
  stacey-headshot-seated.png         (from Stacey_Headshot_Seated.png)
  team-fireplace.jpg                 (from Team_Fireplace.jpg)
  team-kitchen.jpg                   (from Team_Kitchen.jpg)
  team-table.jpg                     (from Team_Table.jpg)
  brian-versetti-headshot.jpg        (from Brian_Versetti_Headshot.jpg)

Shortcut: run  bash copy-images.sh  from the project root.
Until a photo is here, the site shows a branded placeholder in its spot.

Adding Jordan's or Debra's headshot later: save it here as
jordan-jenkins-headshot.jpg / debra-monteleone-headshot.jpg and follow
src/routes/index.tsx and about.tsx (swap the initials placeholder for an <Img>).
