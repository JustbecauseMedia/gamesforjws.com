"""Upload only the public tree to the site's existing FTP document root. No deletions."""
import os, ssl, ftplib
from pathlib import Path

host=os.environ['FTP_SERVER'].strip()
user=os.environ['FTP_USERNAME']
password=os.environ['FTP_PASSWORD']
with ftplib.FTP_TLS(context=ssl.create_default_context(),timeout=60) as ftp:
    ftp.connect(host,21)
    ftp.login(user,password)
    ftp.prot_p()
    # SiteGround accounts may be rooted to an individual domain or the hosting account.
    for root in ['/gamesforjws.com/public_html','/public_html']:
        try:
            ftp.cwd(root)
            break
        except ftplib.error_perm:
            continue
    else:
        raise RuntimeError('Cannot locate the Games For JWs public_html directory. Verify the FTP home path.')
    print('Confirmed FTP web root:',root)
    for file in sorted(Path('public').rglob('*'),key=lambda f:(f.name=='index.html',str(f))):
        if not file.is_file():continue
        rel=file.relative_to('public')
        ftp.cwd(root)
        for part in rel.parts[:-1]:
            try:ftp.cwd(part)
            except ftplib.error_perm:
                ftp.mkd(part);ftp.cwd(part)
        with file.open('rb') as stream:
            ftp.storbinary('STOR '+rel.name,stream)
        print('Uploaded',rel)
