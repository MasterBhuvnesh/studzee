# ASSETS

## LEVELS

Copies of the level and badge artwork, kept so the art can be restored if the
storage project loses it. The app does not read these files. It loads the art
from the URLs built from `LEVEL_ART` in `src/models/gamification.ts`:

```
https://lammfakgegmrkxdkwukd.supabase.co/storage/v1/object/public/images/levels/<key>.png
```

To restore, upload every file in `levels/` to the `images` bucket under the
`levels/` folder with the same filenames. The key in each filename has to match
the `key` of its level or badge.
