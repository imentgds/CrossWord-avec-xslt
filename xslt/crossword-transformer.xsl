<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8" indent="yes"/>
    
    <!-- Template principal -->
    <xsl:template match="/crossword">
        <div class="xsl-preview">
            <h3>📄 Aperçu transformé (XSLT)</h3>
            <table class="xsl-grid">
                <xsl:for-each select="solutionGrid/row">
                    <tr>
                        <xsl:for-each select="string-to-codepoints(.)">
                            <td class="xsl-cell">
                                <xsl:value-of select="codepoints-to-string(.)"/>
                            </td>
                        </xsl:for-each>
                    </tr>
                </xsl:for-each>
            </table>
            <div class="xsl-clues">
                <h4>📌 Indices horizontaux :</h4>
                <ul>
                    <xsl:for-each select="clues/clue">
                        <li>
                            <strong><xsl:value-of select="@number"/></strong> - 
                            <xsl:value-of select="description"/>
                        </li>
                    </xsl:for-each>
                </ul>
            </div>
        </div>
    </xsl:template>
    
</xsl:stylesheet>