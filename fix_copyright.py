c = open('home.html', 'r', encoding='utf-8', errors='replace').read()
# Replace any broken copyright text
import re
c = re.sub(r'[^\x00-\x7F]{1,3} 2026 StudyHub, RCF FUTA\. All rights reserved\.', '\u00a9 2026 StudyHub, RCF FUTA. All rights reserved.', c)
open('home.html', 'w', encoding='utf-8').write(c)
print('Fixed copyright')
# Verify
c2 = open('home.html', 'r', encoding='utf-8').read()
idx = c2.find('\u00a9 2026 StudyHub')
if idx >= 0:
    print('Verified:', repr(c2[idx:idx+50]))
else:
    print('Still broken')
